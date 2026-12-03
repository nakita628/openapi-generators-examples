import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const _3Router = t.router({
  get3Authentication: t.procedure
    .output(
      type({
        'success?': 'boolean',
        'status_code?': 'number.integer',
        'status_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountId: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
      }),
    )
    .output(
      type({
        'avatar?': type({
          'gravatar?': type({ 'hash?': 'string' }),
          'tmdb?': type({ 'avatar_path?': 'string' }),
        }),
        'id?': 'number.integer',
        'iso_639_1?': 'string',
        'iso_3166_1?': 'string',
        'name?': 'string',
        'include_adult?': 'boolean',
        'username?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AccountAccountIdFavorite: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        RAW_BODY: 'string',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AccountAccountIdWatchlist: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        RAW_BODY: 'string',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdFavoriteMovies: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        'sort_by?': "'created_at.asc' | 'created_at.desc'",
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdFavoriteTv: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        'sort_by?': "'created_at.asc' | 'created_at.desc'",
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdLists: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'description?': 'string',
            'favorite_count?': 'number.integer',
            'id?': 'number.integer',
            'item_count?': 'number.integer',
            'iso_639_1?': 'string',
            'list_type?': 'string',
            'name?': 'string',
            'poster_path?': 'unknown',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdRatedMovies: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        'sort_by?': "'created_at.asc' | 'created_at.desc'",
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdRatedTv: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        'sort_by?': "'created_at.asc' | 'created_at.desc'",
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdRatedTvEpisodes: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        'sort_by?': "'created_at.asc' | 'created_at.desc'",
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'air_date?': 'string',
            'episode_number?': 'number.integer',
            'id?': 'number.integer',
            'name?': 'string',
            'overview?': 'string',
            'production_code?': 'string',
            'runtime?': 'number.integer',
            'season_number?': 'number.integer',
            'show_id?': 'number.integer',
            'still_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdWatchlistMovies: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        'sort_by?': "'created_at.asc' | 'created_at.desc'",
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AccountAccountIdWatchlistTv: t.procedure
    .input(
      type({
        account_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        'sort_by?': "'created_at.asc' | 'created_at.desc'",
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AuthenticationGuestSessionNew: t.procedure
    .output(type({ 'success?': 'boolean', 'guest_session_id?': 'string', 'expires_at?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3AuthenticationTokenNew: t.procedure
    .output(type({ 'success?': 'boolean', 'expires_at?': 'string', 'request_token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AuthenticationSessionNew: t.procedure
    .input(type({ RAW_BODY: 'string' }))
    .output(type({ 'success?': 'boolean', 'session_id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AuthenticationSessionConvert4: t.procedure
    .input(type({ RAW_BODY: 'string' }))
    .output(type({ 'success?': 'boolean', 'session_id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3AuthenticationTokenValidateWithLogin: t.procedure
    .input(type({ RAW_BODY: 'string' }))
    .output(type({ 'success?': 'boolean', 'expires_at?': 'string', 'request_token?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3AuthenticationSession: t.procedure
    .input(type({ RAW_BODY: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CertificationMovieList: t.procedure
    .output(
      type({
        'certifications?': type({
          'AU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'BG?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'BR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'CA?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'CA-QC?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'DE?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'DK?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ES?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'FI?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'FR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'GB?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'HU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IN?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'LT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MY?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NL?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NO?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NZ?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PH?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'RU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SE?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'US?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'KR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SK?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TH?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MX?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ID?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'AR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'GR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TW?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ZA?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SG?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IE?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'JP?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'VI?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'CH?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IL?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'HK?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MO?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'LV?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'LU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CertificationTvList: t.procedure
    .output(
      type({
        'certifications?': type({
          'AU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'BR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'CA?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'CA-QC?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'DE?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ES?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'FR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'GB?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'HU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'KR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'LT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NL?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PH?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'RU?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SK?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TH?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'US?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IT?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'FI?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MY?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NZ?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'NO?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'BG?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MX?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IN?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'DK?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SE?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ID?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'AR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PL?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'MA?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'GR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'IL?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'TW?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'ZA?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'SG?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'PR?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
          'VI?': type(
            type({ 'certification?': 'string', 'meaning?': 'string', 'order?': 'number.integer' }),
          ).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieChanges: t.procedure
    .input(
      type({
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'results?': type(type({ 'id?': 'number.integer', 'adult?': 'boolean' })).array(),
        'page?': 'number.integer',
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonChanges: t.procedure
    .input(
      type({
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'results?': type(type({ 'id?': 'number.integer', 'adult?': 'boolean' })).array(),
        'page?': 'number.integer',
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvChanges: t.procedure
    .input(
      type({
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'results?': type(type({ 'id?': 'number.integer', 'adult?': 'boolean' })).array(),
        'page?': 'number.integer',
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CollectionCollectionId: t.procedure
    .input(
      type({
        collection_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'name?': 'string',
        'original_language?': 'string',
        'original_name?': 'string',
        'overview?': 'string',
        'poster_path?': 'string',
        'backdrop_path?': 'string',
        'parts?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'name?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'original_language?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'release_date?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CollectionCollectionIdImages: t.procedure
    .input(
      type({
        collection_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_image_language?': 'string',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'backdrops?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'unknown',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
        'posters?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CollectionCollectionIdTranslations: t.procedure
    .input(type({ collection_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({ 'title?': 'string', 'overview?': 'string', 'homepage?': 'string' }),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CompanyCompanyId: t.procedure
    .input(type({ company_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'description?': 'string',
        'headquarters?': 'string',
        'homepage?': 'string',
        'id?': 'number.integer',
        'logo_path?': 'string',
        'name?': 'string',
        'origin_country?': 'string',
        'parent_company?': 'unknown',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CompanyCompanyIdAlternativeNames: t.procedure
    .input(type({ company_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(type({ 'name?': 'string', 'type?': 'string' })).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CompanyCompanyIdImages: t.procedure
    .input(type({ company_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'logos?': type(
          type({
            'aspect_ratio?': 'number',
            'file_path?': 'string',
            'height?': 'number.integer',
            'id?': 'string',
            'file_type?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3Configuration: t.procedure
    .output(
      type({
        'images?': type({
          'base_url?': 'string',
          'secure_base_url?': 'string',
          'backdrop_sizes?': 'string[]',
          'logo_sizes?': 'string[]',
          'poster_sizes?': 'string[]',
          'profile_sizes?': 'string[]',
          'still_sizes?': 'string[]',
        }),
        'change_keys?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationCountries: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(
      type(
        type({ 'iso_3166_1?': 'string', 'english_name?': 'string', 'native_name?': 'string' }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationJobs: t.procedure
    .output(type(type({ 'department?': 'string', 'jobs?': 'string[]' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationLanguages: t.procedure
    .output(
      type(type({ 'iso_639_1?': 'string', 'english_name?': 'string', 'name?': 'string' })).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ConfigurationPrimaryTranslations: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get3ConfigurationTimezones: t.procedure
    .output(type(type({ 'iso_3166_1?': 'string', 'zones?': 'string[]' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3CreditCreditId: t.procedure
    .input(type({ credit_id: 'string', 'language?': 'string' }))
    .output(
      type({
        'credit_type?': 'string',
        'department?': 'string',
        'job?': 'string',
        'media?': type({
          'adult?': 'boolean',
          'backdrop_path?': 'string',
          'id?': 'number.integer',
          'name?': 'string',
          'original_language?': 'string',
          'original_name?': 'string',
          'overview?': 'string',
          'poster_path?': 'string',
          'media_type?': 'string',
          'genre_ids?': 'number.integer[]',
          'popularity?': 'number',
          'first_air_date?': 'string',
          'vote_average?': 'number',
          'vote_count?': 'number.integer',
          'origin_country?': 'string[]',
          'character?': 'string',
          'episodes?': 'unknown[]',
          'seasons?': type(
            type({
              'air_date?': 'string',
              'episode_count?': 'number.integer',
              'id?': 'number.integer',
              'name?': 'string',
              'overview?': 'string',
              'poster_path?': 'string',
              'season_number?': 'number.integer',
              'show_id?': 'number.integer',
            }),
          ).array(),
        }),
        'media_type?': 'string',
        'id?': 'string',
        'person?': type({
          'adult?': 'boolean',
          'id?': 'number.integer',
          'name?': 'string',
          'original_name?': 'string',
          'media_type?': 'string',
          'popularity?': 'number',
          'gender?': 'number.integer',
          'known_for_department?': 'string',
          'profile_path?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3DiscoverMovie: t.procedure
    .input(
      type({
        'certification?': 'string',
        'certification.gte?': 'string',
        'certification.lte?': 'string',
        'certification_country?': 'string',
        'include_adult?': 'boolean',
        'include_video?': 'boolean',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'primary_release_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'primary_release_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'primary_release_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'region?': 'string',
        'release_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'release_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort_by?':
          "'original_title.asc' | 'original_title.desc' | 'popularity.asc' | 'popularity.desc' | 'revenue.asc' | 'revenue.desc' | 'primary_release_date.asc' | 'title.asc' | 'title.desc' | 'primary_release_date.desc' | 'vote_average.asc' | 'vote_average.desc' | 'vote_count.asc' | 'vote_count.desc'",
        'vote_average.gte?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vote_average.lte?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vote_count.gte?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vote_count.lte?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'watch_region?': 'string',
        'with_cast?': 'string',
        'with_companies?': 'string',
        'with_crew?': 'string',
        'with_genres?': 'string',
        'with_keywords?': 'string',
        'with_origin_country?': 'string',
        'with_original_language?': 'string',
        'with_people?': 'string',
        'with_release_type?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'with_runtime.gte?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'with_runtime.lte?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'with_watch_monetization_types?': 'string',
        'with_watch_providers?': 'string',
        'without_companies?': 'string',
        'without_genres?': 'string',
        'without_keywords?': 'string',
        'without_watch_providers?': 'string',
        'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3DiscoverTv: t.procedure
    .input(
      type({
        'air_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'air_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'first_air_date_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'first_air_date.gte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'first_air_date.lte?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'include_adult?': 'boolean',
        'include_null_first_air_dates?': 'boolean',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'screened_theatrically?': 'boolean',
        'sort_by?':
          "'first_air_date.asc' | 'first_air_date.desc' | 'name.asc' | 'name.desc' | 'original_name.asc' | 'original_name.desc' | 'popularity.asc' | 'popularity.desc' | 'vote_average.asc' | 'vote_average.desc' | 'vote_count.asc' | 'vote_count.desc'",
        'timezone?': 'string',
        'vote_average.gte?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vote_average.lte?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vote_count.gte?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vote_count.lte?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'watch_region?': 'string',
        'with_companies?': 'string',
        'with_genres?': 'string',
        'with_keywords?': 'string',
        'with_networks?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'with_origin_country?': 'string',
        'with_original_language?': 'string',
        'with_runtime.gte?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'with_runtime.lte?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'with_status?': 'string',
        'with_watch_monetization_types?': 'string',
        'with_watch_providers?': 'string',
        'without_companies?': 'string',
        'without_genres?': 'string',
        'without_keywords?': 'string',
        'without_watch_providers?': 'string',
        'with_type?': 'string',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'backdrop_path?': 'string',
            'first_air_date?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'name?': 'string',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3FindExternalId: t.procedure
    .input(
      type({
        external_id: 'string',
        external_source:
          "'imdb_id' | 'facebook_id' | 'instagram_id' | 'tvdb_id' | 'tiktok_id' | 'twitter_id' | 'wikidata_id' | 'youtube_id'",
        'language?': 'string',
      }),
    )
    .output(
      type({
        'movie_results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'title?': 'string',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'release_date?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'person_results?': 'unknown[]',
        'tv_results?': 'unknown[]',
        'tv_episode_results?': 'unknown[]',
        'tv_season_results?': 'unknown[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GenreMovieList: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(type({ 'genres?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GenreTvList: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(type({ 'genres?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GuestSessionGuestSessionIdRatedMovies: t.procedure
    .input(
      type({
        guest_session_id: 'string',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': "'created_at.asc' | 'created_at.desc'",
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GuestSessionGuestSessionIdRatedTv: t.procedure
    .input(
      type({
        guest_session_id: 'string',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': "'created_at.asc' | 'created_at.desc'",
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3GuestSessionGuestSessionIdRatedTvEpisodes: t.procedure
    .input(
      type({
        guest_session_id: 'string',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': "'created_at.asc' | 'created_at.desc'",
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'air_date?': 'string',
            'episode_number?': 'number.integer',
            'id?': 'number.integer',
            'name?': 'string',
            'overview?': 'string',
            'production_code?': 'string',
            'runtime?': 'number.integer',
            'season_number?': 'number.integer',
            'show_id?': 'number.integer',
            'still_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'rating?': 'number',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3KeywordKeywordId: t.procedure
    .input(type({ keyword_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type({ 'id?': 'number.integer', 'name?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3KeywordKeywordIdMovies: t.procedure
    .input(
      type({
        keyword_id: 'string',
        'include_adult?': 'boolean',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3ListListIdAddItem: t.procedure
    .input(
      type({
        list_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        session_id: 'string',
        'RAW_BODY?': 'string',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ListListIdItemStatus: t.procedure
    .input(
      type({
        list_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'movie_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type({ 'id?': 'number.integer', 'item_present?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3ListListIdClear: t.procedure
    .input(
      type({
        list_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        session_id: 'string',
        confirm: 'boolean',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3List: t.procedure
    .input(type({ session_id: 'string', RAW_BODY: 'string' }))
    .output(
      type({
        'status_message?': 'string',
        'success?': 'boolean',
        'status_code?': 'number.integer',
        'list_id?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ListListId: t.procedure
    .input(
      type({
        list_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'created_by?': 'string',
        'description?': 'string',
        'favorite_count?': 'number.integer',
        'id?': 'string',
        'items?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'media_type?': 'string',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'item_count?': 'number.integer',
        'iso_639_1?': 'string',
        'name?': 'string',
        'poster_path?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3ListListId: t.procedure
    .input(
      type({
        list_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        session_id: 'string',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3ListListIdRemoveItem: t.procedure
    .input(
      type({
        list_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        session_id: 'string',
        RAW_BODY: 'string',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieNowPlaying: t.procedure
    .input(
      type({
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'region?': 'string',
      }),
    )
    .output(
      type({
        'dates?': type({ 'maximum?': 'string', 'minimum?': 'string' }),
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MoviePopular: t.procedure
    .input(
      type({
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'region?': 'string',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieTopRated: t.procedure
    .input(
      type({
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'region?': 'string',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieUpcoming: t.procedure
    .input(
      type({
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'region?': 'string',
      }),
    )
    .output(
      type({
        'dates?': type({ 'maximum?': 'string', 'minimum?': 'string' }),
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieId: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'append_to_response?': 'string',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'adult?': 'boolean',
        'backdrop_path?': 'string',
        'belongs_to_collection?': type({
          'id?': 'number.integer',
          'name?': 'string',
          'poster_path?': 'string',
          'backdrop_path?': 'string',
        }),
        'budget?': 'number.integer',
        'genres?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
        'homepage?': 'string',
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'origin_country?': 'string[]',
        'original_language?': 'string',
        'original_title?': 'string',
        'overview?': 'string',
        'popularity?': 'number',
        'poster_path?': 'string',
        'production_companies?': type(
          type({
            'id?': 'number.integer',
            'logo_path?': 'string',
            'name?': 'string',
            'origin_country?': 'string',
          }),
        ).array(),
        'production_countries?': type(type({ 'iso_3166_1?': 'string', 'name?': 'string' })).array(),
        'release_date?': 'string',
        'revenue?': 'number.integer',
        'runtime?': 'number.integer',
        'spoken_languages?': type(
          type({ 'english_name?': 'string', 'iso_639_1?': 'string', 'name?': 'string' }),
        ).array(),
        'status?': 'string',
        'tagline?': 'string',
        'title?': 'string',
        'video?': 'boolean',
        'vote_average?': 'number',
        'vote_count?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdAccountStates: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        'guest_session_id?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'favorite?': 'boolean',
        'rated?': type({ 'value?': 'number.integer' }),
        'watchlist?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdAlternativeTitles: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'country?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'titles?': type(
          type({ 'iso_3166_1?': 'string', 'title?': 'string', 'type?': 'string' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdChanges: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'key?': 'string',
            'items?': type(
              type({
                'id?': 'string',
                'action?': 'string',
                'time?': 'string',
                'iso_639_1?': 'string',
                'iso_3166_1?': 'string',
                'value?': type({ 'poster?': type({ 'file_path?': 'string' }) }),
              }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdCredits: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'cast_id?': 'number.integer',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'credit_id?': 'string',
            'department?': 'string',
            'job?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdExternalIds: t.procedure
    .input(type({ movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'wikidata_id?': 'unknown',
        'facebook_id?': 'string',
        'instagram_id?': 'unknown',
        'twitter_id?': 'unknown',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdImages: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_image_language?': 'string',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'backdrops?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'unknown',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
        'id?': 'number.integer',
        'logos?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
        'posters?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdKeywords: t.procedure
    .input(type({ movie_id: 'string' }))
    .output(
      type({
        'id?': 'number.integer',
        'keywords?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieLatest: t.procedure
    .output(
      type({
        'adult?': 'boolean',
        'backdrop_path?': 'unknown',
        'belongs_to_collection?': 'unknown',
        'budget?': 'number.integer',
        'genres?': 'unknown[]',
        'homepage?': 'string',
        'id?': 'number.integer',
        'imdb_id?': 'unknown',
        'original_language?': 'string',
        'original_title?': 'string',
        'overview?': 'string',
        'popularity?': 'number.integer',
        'poster_path?': 'unknown',
        'production_companies?': 'unknown[]',
        'production_countries?': 'unknown[]',
        'release_date?': 'string',
        'revenue?': 'number.integer',
        'runtime?': 'number.integer',
        'spoken_languages?': 'unknown[]',
        'status?': 'string',
        'tagline?': 'string',
        'title?': 'string',
        'video?': 'boolean',
        'vote_average?': 'number.integer',
        'vote_count?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdLists: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'description?': 'string',
            'favorite_count?': 'number.integer',
            'id?': 'number.integer',
            'item_count?': 'number.integer',
            'iso_639_1?': 'string',
            'list_type?': 'string',
            'name?': 'string',
            'poster_path?': 'unknown',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdRecommendations: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdReleaseDates: t.procedure
    .input(type({ movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'iso_3166_1?': 'string',
            'release_dates?': type(
              type({
                'certification?': 'string',
                'descriptors?': 'unknown[]',
                'iso_639_1?': 'string',
                'note?': 'string',
                'release_date?': 'string',
                'type?': 'number.integer',
              }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdReviews: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'author?': 'string',
            'author_details?': type({
              'name?': 'string',
              'username?': 'string',
              'avatar_path?': 'string',
              'rating?': 'unknown',
            }),
            'content?': 'string',
            'created_at?': 'string',
            'id?': 'string',
            'updated_at?': 'string',
            'url?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdSimilar: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdTranslations: t.procedure
    .input(type({ movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({
              'homepage?': 'string',
              'overview?': 'string',
              'runtime?': 'number.integer',
              'tagline?': 'string',
              'title?': 'string',
            }),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdVideos: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'iso_639_1?': 'string',
            'iso_3166_1?': 'string',
            'name?': 'string',
            'key?': 'string',
            'site?': 'string',
            'size?': 'number.integer',
            'type?': 'string',
            'official?': 'boolean',
            'published_at?': 'string',
            'id?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3MovieMovieIdWatchProviders: t.procedure
    .input(type({ movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'results?': type({
          'AE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AR?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BA?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BE?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BG?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BH?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CA?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CO?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CV?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DK?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EC?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EE?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EG?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ES?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'ads?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FJ?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FR?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GF?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HR?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'ads?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ID?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IE?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IQ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IS?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JP?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'KR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'KW?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LT?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LV?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MD?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MU?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MX?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MZ?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NO?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'OM?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PE?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'QA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RU?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SE?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SI?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SK?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SV?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TR?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TW?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'UG?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'US?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'UY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'VE?': type({
            'link?': 'string',
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'YE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3MovieMovieIdRating: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'guest_session_id?': 'string',
        'session_id?': 'string',
        RAW_BODY: 'string',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3MovieMovieIdRating: t.procedure
    .input(
      type({
        movie_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'guest_session_id?': 'string',
        'session_id?': 'string',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3NetworkNetworkId: t.procedure
    .input(type({ network_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'headquarters?': 'string',
        'homepage?': 'string',
        'id?': 'number.integer',
        'logo_path?': 'string',
        'name?': 'string',
        'origin_country?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3NetworkNetworkIdAlternativeNames: t.procedure
    .input(type({ network_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(type({ 'name?': 'string', 'type?': 'string' })).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3NetworkNetworkIdImages: t.procedure
    .input(type({ network_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'logos?': type(
          type({
            'aspect_ratio?': 'number',
            'file_path?': 'string',
            'height?': 'number.integer',
            'id?': 'string',
            'file_type?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPopular: t.procedure
    .input(
      type({
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for?': type(
              type({
                'adult?': 'boolean',
                'backdrop_path?': 'string',
                'genre_ids?': 'number.integer[]',
                'id?': 'number.integer',
                'media_type?': 'string',
                'original_language?': 'string',
                'original_title?': 'string',
                'overview?': 'string',
                'poster_path?': 'string',
                'release_date?': 'string',
                'title?': 'string',
                'video?': 'boolean',
                'vote_average?': 'number',
                'vote_count?': 'number.integer',
              }),
            ).array(),
            'known_for_department?': 'string',
            'name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonId: t.procedure
    .input(
      type({
        person_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'append_to_response?': 'string',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'adult?': 'boolean',
        'also_known_as?': 'string[]',
        'biography?': 'string',
        'birthday?': 'string',
        'deathday?': 'unknown',
        'gender?': 'number.integer',
        'homepage?': 'unknown',
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'known_for_department?': 'string',
        'name?': 'string',
        'place_of_birth?': 'string',
        'popularity?': 'number',
        'profile_path?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdChanges: t.procedure
    .input(
      type({
        person_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'key?': 'string',
            'items?': type(
              type({
                'id?': 'string',
                'action?': 'string',
                'time?': 'string',
                'iso_639_1?': 'string',
                'iso_3166_1?': 'string',
                'value?': 'string',
              }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdCombinedCredits: t.procedure
    .input(type({ person_id: 'string', 'language?': 'string' }))
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
            'media_type?': 'string',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'credit_id?': 'string',
            'department?': 'string',
            'job?': 'string',
            'media_type?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdExternalIds: t.procedure
    .input(type({ person_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'freebase_mid?': 'string',
        'freebase_id?': 'string',
        'imdb_id?': 'string',
        'tvrage_id?': 'number.integer',
        'wikidata_id?': 'string',
        'facebook_id?': 'string',
        'instagram_id?': 'string',
        'tiktok_id?': 'string',
        'twitter_id?': 'string',
        'youtube_id?': 'unknown',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdImages: t.procedure
    .input(type({ person_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'profiles?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'unknown',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonLatest: t.procedure
    .output(
      type({
        'adult?': 'boolean',
        'also_known_as?': 'unknown[]',
        'biography?': 'string',
        'birthday?': 'unknown',
        'deathday?': 'unknown',
        'gender?': 'number.integer',
        'homepage?': 'unknown',
        'id?': 'number.integer',
        'imdb_id?': 'unknown',
        'known_for_department?': 'unknown',
        'name?': 'string',
        'place_of_birth?': 'unknown',
        'popularity?': 'number.integer',
        'profile_path?': 'unknown',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdMovieCredits: t.procedure
    .input(
      type({
        person_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'credit_id?': 'string',
            'department?': 'string',
            'job?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdTvCredits: t.procedure
    .input(
      type({
        person_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'character?': 'string',
            'credit_id?': 'string',
            'episode_count?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'credit_id?': 'string',
            'department?': 'string',
            'episode_count?': 'number.integer',
            'job?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdTaggedImages: t.procedure
    .input(
      type({
        person_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'aspect_ratio?': 'number',
            'file_path?': 'string',
            'height?': 'number.integer',
            'id?': 'string',
            'iso_639_1?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
            'image_type?': 'string',
            'media?': type({
              'adult?': 'boolean',
              'backdrop_path?': 'string',
              'id?': 'number.integer',
              'title?': 'string',
              'original_language?': 'string',
              'original_title?': 'string',
              'overview?': 'string',
              'poster_path?': 'string',
              'media_type?': 'string',
              'genre_ids?': 'number.integer[]',
              'popularity?': 'number',
              'release_date?': 'string',
              'video?': 'boolean',
              'vote_average?': 'number',
              'vote_count?': 'number.integer',
            }),
            'media_type?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3PersonPersonIdTranslations: t.procedure
    .input(type({ person_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({ 'biography?': 'string', 'name?': 'string' }),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3ReviewReviewId: t.procedure
    .input(type({ review_id: 'string' }))
    .output(
      type({
        'id?': 'string',
        'author?': 'string',
        'author_details?': type({
          'name?': 'string',
          'username?': 'string',
          'avatar_path?': 'string',
          'rating?': 'number.integer',
        }),
        'content?': 'string',
        'created_at?': 'string',
        'iso_639_1?': 'string',
        'media_id?': 'number.integer',
        'media_title?': 'string',
        'media_type?': 'string',
        'updated_at?': 'string',
        'url?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchCollection: t.procedure
    .input(
      type({
        query: 'string',
        'include_adult?': 'boolean',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'region?': 'string',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'name?': 'string',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchCompany: t.procedure
    .input(
      type({
        query: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'id?': 'number.integer',
            'logo_path?': 'string',
            'name?': 'string',
            'origin_country?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchKeyword: t.procedure
    .input(
      type({
        query: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchMovie: t.procedure
    .input(
      type({
        query: 'string',
        'include_adult?': 'boolean',
        'language?': 'string',
        'primary_release_year?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'region?': 'string',
        'year?': 'string',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'release_date?': 'string',
            'title?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchMulti: t.procedure
    .input(
      type({
        query: 'string',
        'include_adult?': 'boolean',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'title?': 'string',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'release_date?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'name?': 'string',
            'original_name?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchPerson: t.procedure
    .input(
      type({
        query: 'string',
        'include_adult?': 'boolean',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'known_for?': type(
              type({
                'adult?': 'boolean',
                'backdrop_path?': 'string',
                'id?': 'number.integer',
                'title?': 'string',
                'original_language?': 'string',
                'original_title?': 'string',
                'overview?': 'string',
                'poster_path?': 'string',
                'media_type?': 'string',
                'genre_ids?': 'number.integer[]',
                'popularity?': 'number',
                'release_date?': 'string',
                'video?': 'boolean',
                'vote_average?': 'number',
                'vote_count?': 'number.integer',
              }),
            ).array(),
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3SearchTv: t.procedure
    .input(
      type({
        query: 'string',
        'first_air_date_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_adult?': 'boolean',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingAllTimeWindow: t.procedure
    .input(type({ time_window: "'day' | 'week'", 'language?': 'string' }))
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'title?': 'string',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'release_date?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingMovieTimeWindow: t.procedure
    .input(type({ time_window: "'day' | 'week'", 'language?': 'string' }))
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'title?': 'string',
            'original_language?': 'string',
            'original_title?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'release_date?': 'string',
            'video?': 'boolean',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingPersonTimeWindow: t.procedure
    .input(type({ time_window: "'day' | 'week'", 'language?': 'string' }))
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'id?': 'number.integer',
            'name?': 'string',
            'original_name?': 'string',
            'media_type?': 'string',
            'popularity?': 'number',
            'gender?': 'number.integer',
            'known_for_department?': 'string',
            'profile_path?': 'string',
            'known_for?': type(
              type({
                'adult?': 'boolean',
                'backdrop_path?': 'string',
                'id?': 'number.integer',
                'title?': 'string',
                'original_language?': 'string',
                'original_title?': 'string',
                'overview?': 'string',
                'poster_path?': 'string',
                'media_type?': 'string',
                'genre_ids?': 'number.integer[]',
                'popularity?': 'number',
                'release_date?': 'string',
                'video?': 'boolean',
                'vote_average?': 'number',
                'vote_count?': 'number.integer',
              }),
            ).array(),
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TrendingTvTimeWindow: t.procedure
    .input(type({ time_window: "'day' | 'week'", 'language?': 'string' }))
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'name?': 'string',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'first_air_date?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'origin_country?': 'string[]',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvAiringToday: t.procedure
    .input(
      type({
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'timezone?': 'string',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'backdrop_path?': 'string',
            'first_air_date?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'name?': 'string',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvOnTheAir: t.procedure
    .input(
      type({
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'timezone?': 'string',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'backdrop_path?': 'string',
            'first_air_date?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'name?': 'string',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvPopular: t.procedure
    .input(
      type({
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'backdrop_path?': 'string',
            'first_air_date?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'name?': 'string',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvTopRated: t.procedure
    .input(
      type({
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'backdrop_path?': 'string',
            'first_air_date?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'name?': 'string',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesId: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'append_to_response?': 'string',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'adult?': 'boolean',
        'backdrop_path?': 'string',
        'created_by?': type(
          type({
            'id?': 'number.integer',
            'credit_id?': 'string',
            'name?': 'string',
            'gender?': 'number.integer',
            'profile_path?': 'string',
          }),
        ).array(),
        'episode_run_time?': 'number.integer[]',
        'first_air_date?': 'string',
        'genres?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
        'homepage?': 'string',
        'id?': 'number.integer',
        'in_production?': 'boolean',
        'languages?': 'string[]',
        'last_air_date?': 'string',
        'last_episode_to_air?': type({
          'id?': 'number.integer',
          'name?': 'string',
          'overview?': 'string',
          'vote_average?': 'number',
          'vote_count?': 'number.integer',
          'air_date?': 'string',
          'episode_number?': 'number.integer',
          'production_code?': 'string',
          'runtime?': 'number.integer',
          'season_number?': 'number.integer',
          'show_id?': 'number.integer',
          'still_path?': 'string',
        }),
        'name?': 'string',
        'next_episode_to_air?': 'unknown',
        'networks?': type(
          type({
            'id?': 'number.integer',
            'logo_path?': 'string',
            'name?': 'string',
            'origin_country?': 'string',
          }),
        ).array(),
        'number_of_episodes?': 'number.integer',
        'number_of_seasons?': 'number.integer',
        'origin_country?': 'string[]',
        'original_language?': 'string',
        'original_name?': 'string',
        'overview?': 'string',
        'popularity?': 'number',
        'poster_path?': 'string',
        'production_companies?': type(
          type({
            'id?': 'number.integer',
            'logo_path?': 'string',
            'name?': 'string',
            'origin_country?': 'string',
          }),
        ).array(),
        'production_countries?': type(type({ 'iso_3166_1?': 'string', 'name?': 'string' })).array(),
        'seasons?': type(
          type({
            'air_date?': 'string',
            'episode_count?': 'number.integer',
            'id?': 'number.integer',
            'name?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'season_number?': 'number.integer',
            'vote_average?': 'number.integer',
          }),
        ).array(),
        'spoken_languages?': type(
          type({ 'english_name?': 'string', 'iso_639_1?': 'string', 'name?': 'string' }),
        ).array(),
        'status?': 'string',
        'tagline?': 'string',
        'type?': 'string',
        'vote_average?': 'number',
        'vote_count?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdAccountStates: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        'guest_session_id?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'favorite?': 'boolean',
        'rated?': type({ 'value?': 'number.integer' }),
        'watchlist?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdAggregateCredits: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'roles?': type(
              type({
                'credit_id?': 'string',
                'character?': 'string',
                'episode_count?': 'number.integer',
              }),
            ).array(),
            'total_episode_count?': 'number.integer',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'jobs?': type(
              type({
                'credit_id?': 'string',
                'job?': 'string',
                'episode_count?': 'number.integer',
              }),
            ).array(),
            'department?': 'string',
            'total_episode_count?': 'number.integer',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdAlternativeTitles: t.procedure
    .input(type({ series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({ 'iso_3166_1?': 'string', 'title?': 'string', 'type?': 'string' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdChanges: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'end_date?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start_date?': 'string',
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'key?': 'string',
            'items?': type(
              type({
                'id?': 'string',
                'action?': 'string',
                'time?': 'string',
                'iso_639_1?': 'string',
                'iso_3166_1?': 'string',
                'value?': type({
                  'poster?': type({ 'file_path?': 'string', 'iso_639_1?': 'string' }),
                }),
                'original_value?': type({
                  'poster?': type({ 'file_path?': 'string', 'iso_639_1?': 'string' }),
                }),
              }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdContentRatings: t.procedure
    .input(type({ series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'results?': type(
          type({ 'descriptors?': 'unknown[]', 'iso_3166_1?': 'string', 'rating?': 'string' }),
        ).array(),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdCredits: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'credit_id?': 'string',
            'department?': 'string',
            'job?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdEpisodeGroups: t.procedure
    .input(type({ series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'results?': type(
          type({
            'description?': 'string',
            'episode_count?': 'number.integer',
            'group_count?': 'number.integer',
            'id?': 'string',
            'name?': 'string',
            'network?': type({
              'id?': 'number.integer',
              'logo_path?': 'string',
              'name?': 'string',
              'origin_country?': 'string',
            }),
            'type?': 'number.integer',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdExternalIds: t.procedure
    .input(type({ series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'freebase_mid?': 'string',
        'freebase_id?': 'string',
        'tvdb_id?': 'number.integer',
        'tvrage_id?': 'number.integer',
        'wikidata_id?': 'string',
        'facebook_id?': 'string',
        'instagram_id?': 'string',
        'twitter_id?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdImages: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_image_language?': 'string',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'backdrops?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'unknown',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
        'id?': 'number.integer',
        'logos?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
        'posters?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdKeywords: t.procedure
    .input(type({ series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(type({ 'name?': 'string', 'id?': 'number.integer' })).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvLatest: t.procedure
    .output(
      type({
        'adult?': 'boolean',
        'backdrop_path?': 'unknown',
        'created_by?': 'unknown[]',
        'episode_run_time?': 'unknown[]',
        'first_air_date?': 'string',
        'genres?': 'unknown[]',
        'homepage?': 'string',
        'id?': 'number.integer',
        'in_production?': 'boolean',
        'languages?': 'unknown[]',
        'last_air_date?': 'string',
        'last_episode_to_air?': type({
          'id?': 'number.integer',
          'name?': 'string',
          'overview?': 'string',
          'vote_average?': 'number.integer',
          'vote_count?': 'number.integer',
          'air_date?': 'string',
          'episode_number?': 'number.integer',
          'production_code?': 'string',
          'runtime?': 'unknown',
          'season_number?': 'number.integer',
          'show_id?': 'number.integer',
          'still_path?': 'unknown',
        }),
        'name?': 'string',
        'next_episode_to_air?': 'unknown',
        'networks?': 'unknown[]',
        'number_of_episodes?': 'number.integer',
        'number_of_seasons?': 'number.integer',
        'origin_country?': 'string[]',
        'original_language?': 'string',
        'original_name?': 'string',
        'overview?': 'string',
        'popularity?': 'number.integer',
        'poster_path?': 'unknown',
        'production_companies?': 'unknown[]',
        'production_countries?': 'unknown[]',
        'seasons?': type(
          type({
            'air_date?': 'unknown',
            'episode_count?': 'number.integer',
            'id?': 'number.integer',
            'name?': 'string',
            'overview?': 'string',
            'poster_path?': 'unknown',
            'season_number?': 'number.integer',
          }),
        ).array(),
        'spoken_languages?': 'unknown[]',
        'status?': 'string',
        'tagline?': 'string',
        'type?': 'string',
        'vote_average?': 'number.integer',
        'vote_count?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdLists: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'description?': 'string',
            'favorite_count?': 'number.integer',
            'id?': 'number.integer',
            'item_count?': 'number.integer',
            'iso_639_1?': 'string',
            'iso_3166_1?': 'string',
            'name?': 'string',
            'poster_path?': 'unknown',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdRecommendations: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'id?': 'number.integer',
            'name?': 'string',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'poster_path?': 'string',
            'media_type?': 'string',
            'genre_ids?': 'number.integer[]',
            'popularity?': 'number',
            'first_air_date?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'origin_country?': 'string[]',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdReviews: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'page?': 'number.integer',
        'results?': type(
          type({
            'author?': 'string',
            'author_details?': type({
              'name?': 'string',
              'username?': 'string',
              'avatar_path?': 'string',
              'rating?': 'number.integer',
            }),
            'content?': 'string',
            'created_at?': 'string',
            'id?': 'string',
            'updated_at?': 'string',
            'url?': 'string',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdScreenedTheatrically: t.procedure
    .input(type({ series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'id?': 'number.integer',
            'episode_number?': 'number.integer',
            'season_number?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSimilar: t.procedure
    .input(
      type({
        series_id: 'string',
        'language?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'page?': 'number.integer',
        'results?': type(
          type({
            'adult?': 'boolean',
            'backdrop_path?': 'string',
            'genre_ids?': 'number.integer[]',
            'id?': 'number.integer',
            'origin_country?': 'string[]',
            'original_language?': 'string',
            'original_name?': 'string',
            'overview?': 'string',
            'popularity?': 'number',
            'poster_path?': 'string',
            'first_air_date?': 'string',
            'name?': 'string',
            'vote_average?': 'number.integer',
            'vote_count?': 'number.integer',
          }),
        ).array(),
        'total_pages?': 'number.integer',
        'total_results?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdTranslations: t.procedure
    .input(type({ series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({
              'name?': 'string',
              'overview?': 'string',
              'homepage?': 'string',
              'tagline?': 'string',
            }),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdVideos: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_video_language?': 'string',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'iso_639_1?': 'string',
            'iso_3166_1?': 'string',
            'name?': 'string',
            'key?': 'string',
            'site?': 'string',
            'size?': 'number.integer',
            'type?': 'string',
            'official?': 'boolean',
            'published_at?': 'string',
            'id?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdWatchProviders: t.procedure
    .input(type({ series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'id?': 'number.integer',
        'results?': type({
          'AE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CA?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DE?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ES?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FI?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FR?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GF?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GQ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ID?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IQ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JP?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'KE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'KR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MD?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MX?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'ads?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SV?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TW?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'UG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'US?': type({
            'link?': 'string',
            'free?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'UY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'VE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3TvSeriesIdRating: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'guest_session_id?': 'string',
        'session_id?': 'string',
        RAW_BODY: 'string',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3TvSeriesIdRating: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'guest_session_id?': 'string',
        'session_id?': 'string',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumber: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'append_to_response?': 'string',
        'language?': 'string',
      }),
    )
    .output(
      type({
        '_id?': 'string',
        'air_date?': 'string',
        'episodes?': type(
          type({
            'air_date?': 'string',
            'episode_number?': 'number.integer',
            'episode_type?': 'string',
            'id?': 'number.integer',
            'name?': 'string',
            'overview?': 'string',
            'production_code?': 'string',
            'runtime?': 'number.integer',
            'season_number?': 'number.integer',
            'show_id?': 'number.integer',
            'still_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'crew?': type(
              type({
                'department?': 'string',
                'job?': 'string',
                'credit_id?': 'string',
                'adult?': 'boolean',
                'gender?': 'number.integer',
                'id?': 'number.integer',
                'known_for_department?': 'string',
                'name?': 'string',
                'original_name?': 'string',
                'popularity?': 'number',
                'profile_path?': 'string',
              }),
            ).array(),
            'guest_stars?': type(
              type({
                'character?': 'string',
                'credit_id?': 'string',
                'order?': 'number.integer',
                'adult?': 'boolean',
                'gender?': 'number.integer',
                'id?': 'number.integer',
                'known_for_department?': 'string',
                'name?': 'string',
                'original_name?': 'string',
                'popularity?': 'number',
                'profile_path?': 'string',
              }),
            ).array(),
          }),
        ).array(),
        'name?': 'string',
        'networks?': type(
          type({
            'id?': 'number.integer',
            'logo_path?': 'string',
            'name?': 'string',
            'origin_country?': 'string',
          }),
        ).array(),
        'overview?': 'string',
        'id?': 'number.integer',
        'poster_path?': 'string',
        'season_number?': 'number.integer',
        'vote_average?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberAccountStates: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        'guest_session_id?': 'string',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'id?': 'number.integer',
            'episode_number?': 'number.integer',
            'rated?': type({ 'value?': 'number.integer' }),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberAggregateCredits: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'roles?': type(
              type({
                'credit_id?': 'string',
                'character?': 'string',
                'episode_count?': 'number.integer',
              }),
            ).array(),
            'total_episode_count?': 'number.integer',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'unknown',
            'jobs?': type(
              type({
                'credit_id?': 'string',
                'job?': 'string',
                'episode_count?': 'number.integer',
              }),
            ).array(),
            'department?': 'string',
            'total_episode_count?': 'number.integer',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeasonSeasonIdChanges: t.procedure
    .input(
      type({
        'end_date?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start_date?': 'string',
        season_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'changes?': type(
          type({
            'key?': 'string',
            'items?': type(
              type({
                'id?': 'string',
                'action?': 'string',
                'time?': 'string',
                'value?': type({
                  'episode_id?': 'number.integer',
                  'episode_number?': 'number.integer',
                }),
              }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberCredits: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'unknown',
            'credit_id?': 'string',
            'department?': 'string',
            'job?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberExternalIds: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'freebase_mid?': 'string',
        'freebase_id?': 'string',
        'tvdb_id?': 'number.integer',
        'tvrage_id?': 'unknown',
        'wikidata_id?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberImages: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_image_language?': 'string',
        'language?': 'string',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'posters?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'string',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberTranslations: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({ 'name?': 'string', 'overview?': 'string' }),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberVideos: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_video_language?': 'string',
        'language?': 'string',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'iso_639_1?': 'string',
            'iso_3166_1?': 'string',
            'name?': 'string',
            'key?': 'string',
            'site?': 'string',
            'size?': 'number.integer',
            'type?': 'string',
            'official?': 'boolean',
            'published_at?': 'string',
            'id?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberWatchProviders: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type({
          'AD?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'AU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BE?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'BZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CH?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'CZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'DO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'EG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ES?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'FR?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GB?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GG?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GQ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'GY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'HU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ID?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IQ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'IT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'JP?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'rent?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'KE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LB?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'LC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MD?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ME?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ML?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MX?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'MZ?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NL?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'NZ?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'OM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PL?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PT?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'PY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'QA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RO?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RS?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'RU?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SE?': type({
            'link?': 'string',
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SG?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SI?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SK?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SN?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'SV?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TC?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TD?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TH?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TR?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TT?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'TW?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'US?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
            'buy?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'UY?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'VE?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZA?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZM?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
          'ZW?': type({
            'link?': 'string',
            'flatrate?': type(
              type({
                'logo_path?': 'string',
                'provider_id?': 'number.integer',
                'provider_name?': 'string',
                'display_priority?': 'number.integer',
              }),
            ).array(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumber: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        episode_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'append_to_response?': 'string',
        'language?': 'string',
      }),
    )
    .output(
      type({
        'air_date?': 'string',
        'crew?': type(
          type({
            'department?': 'string',
            'job?': 'string',
            'credit_id?': 'string',
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
          }),
        ).array(),
        'episode_number?': 'number.integer',
        'guest_stars?': type(
          type({
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
          }),
        ).array(),
        'name?': 'string',
        'overview?': 'string',
        'id?': 'number.integer',
        'production_code?': 'string',
        'runtime?': 'number.integer',
        'season_number?': 'number.integer',
        'still_path?': 'string',
        'vote_average?': 'number',
        'vote_count?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStates: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'session_id?': 'string',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        episode_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'guest_session_id?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'favorite?': 'boolean',
        'rated?': type({ 'value?': 'number.integer' }),
        'watchlist?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvEpisodeEpisodeIdChanges: t.procedure
    .input(type({ episode_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(
      type({
        'changes?': type(
          type({
            'key?': 'string',
            'items?': type(
              type({ 'id?': 'string', 'action?': 'string', 'time?': 'string', 'value?': 'string' }),
            ).array(),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCredits: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'language?': 'string',
        episode_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'cast?': type(
          type({
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
          }),
        ).array(),
        'crew?': type(
          type({
            'department?': 'string',
            'job?': 'string',
            'credit_id?': 'string',
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
          }),
        ).array(),
        'guest_stars?': type(
          type({
            'character?': 'string',
            'credit_id?': 'string',
            'order?': 'number.integer',
            'adult?': 'boolean',
            'gender?': 'number.integer',
            'id?': 'number.integer',
            'known_for_department?': 'string',
            'name?': 'string',
            'original_name?': 'string',
            'popularity?': 'number',
            'profile_path?': 'string',
          }),
        ).array(),
        'id?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIds: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        episode_number: 'string',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'freebase_mid?': 'string',
        'freebase_id?': 'string',
        'tvdb_id?': 'number.integer',
        'tvrage_id?': 'number.integer',
        'wikidata_id?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImages: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_image_language?': 'string',
        'language?': 'string',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        episode_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'stills?': type(
          type({
            'aspect_ratio?': 'number',
            'height?': 'number.integer',
            'iso_639_1?': 'unknown',
            'file_path?': 'string',
            'vote_average?': 'number',
            'vote_count?': 'number.integer',
            'width?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslations: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        episode_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'translations?': type(
          type({
            'iso_3166_1?': 'string',
            'iso_639_1?': 'string',
            'name?': 'string',
            'english_name?': 'string',
            'data?': type({ 'name?': 'string', 'overview?': 'string' }),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideos: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'include_video_language?': 'string',
        'language?': 'string',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        episode_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'id?': 'number.integer',
        'results?': type(
          type({
            'iso_639_1?': 'string',
            'iso_3166_1?': 'string',
            'name?': 'string',
            'key?': 'string',
            'site?': 'string',
            'size?': 'number.integer',
            'type?': 'string',
            'official?': 'boolean',
            'published_at?': 'string',
            'id?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'guest_session_id?': 'string',
        'session_id?': 'string',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        episode_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        RAW_BODY: 'string',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRating: t.procedure
    .input(
      type({
        series_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'guest_session_id?': 'string',
        'session_id?': 'string',
        season_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        episode_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type({ 'status_code?': 'number.integer', 'status_message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3TvEpisodeGroupTvEpisodeGroupId: t.procedure
    .input(type({ tv_episode_group_id: 'string' }))
    .output(
      type({
        'description?': 'string',
        'episode_count?': 'number.integer',
        'group_count?': 'number.integer',
        'groups?': type(
          type({
            'id?': 'string',
            'name?': 'string',
            'order?': 'number.integer',
            'episodes?': type(
              type({
                'air_date?': 'string',
                'episode_number?': 'number.integer',
                'id?': 'number.integer',
                'name?': 'string',
                'overview?': 'string',
                'production_code?': 'string',
                'runtime?': 'unknown',
                'season_number?': 'number.integer',
                'show_id?': 'number.integer',
                'still_path?': 'string',
                'vote_average?': 'number',
                'vote_count?': 'number.integer',
                'order?': 'number.integer',
              }),
            ).array(),
            'locked?': 'boolean',
          }),
        ).array(),
        'id?': 'string',
        'name?': 'string',
        'network?': type({
          'id?': 'number.integer',
          'logo_path?': 'string',
          'name?': 'string',
          'origin_country?': 'string',
        }),
        'type?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3WatchProvidersRegions: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(
      type({
        'results?': type(
          type({ 'iso_3166_1?': 'string', 'english_name?': 'string', 'native_name?': 'string' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3WatchProvidersMovie: t.procedure
    .input(type({ 'language?': 'string', 'watch_region?': 'string' }))
    .output(
      type({
        'results?': type(
          type({
            'display_priorities?': type({
              'CA?': 'number.integer',
              'AE?': 'number.integer',
              'AR?': 'number.integer',
              'AT?': 'number.integer',
              'AU?': 'number.integer',
              'BE?': 'number.integer',
              'BO?': 'number.integer',
              'BR?': 'number.integer',
              'BG?': 'number.integer',
              'CH?': 'number.integer',
              'CL?': 'number.integer',
              'CO?': 'number.integer',
              'CR?': 'number.integer',
              'CZ?': 'number.integer',
              'DE?': 'number.integer',
              'DK?': 'number.integer',
              'EC?': 'number.integer',
              'EE?': 'number.integer',
              'EG?': 'number.integer',
              'ES?': 'number.integer',
              'FI?': 'number.integer',
              'FR?': 'number.integer',
              'GB?': 'number.integer',
              'GR?': 'number.integer',
              'GT?': 'number.integer',
              'HK?': 'number.integer',
              'HN?': 'number.integer',
              'HU?': 'number.integer',
              'ID?': 'number.integer',
              'IE?': 'number.integer',
              'IN?': 'number.integer',
              'IT?': 'number.integer',
              'JP?': 'number.integer',
              'LT?': 'number.integer',
              'LV?': 'number.integer',
              'MX?': 'number.integer',
              'MY?': 'number.integer',
              'NL?': 'number.integer',
              'NO?': 'number.integer',
              'NZ?': 'number.integer',
              'PE?': 'number.integer',
              'PH?': 'number.integer',
              'PL?': 'number.integer',
              'PT?': 'number.integer',
              'PY?': 'number.integer',
              'RU?': 'number.integer',
              'SA?': 'number.integer',
              'SE?': 'number.integer',
              'SG?': 'number.integer',
              'SK?': 'number.integer',
              'TH?': 'number.integer',
              'TR?': 'number.integer',
              'TW?': 'number.integer',
              'US?': 'number.integer',
              'VE?': 'number.integer',
              'ZA?': 'number.integer',
              'SI?': 'number.integer',
              'CV?': 'number.integer',
              'GH?': 'number.integer',
              'MU?': 'number.integer',
              'MZ?': 'number.integer',
              'UG?': 'number.integer',
              'IL?': 'number.integer',
            }),
            'display_priority?': 'number.integer',
            'logo_path?': 'string',
            'provider_name?': 'string',
            'provider_id?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get3WatchProvidersTv: t.procedure
    .input(type({ 'language?': 'string', 'watch_region?': 'string' }))
    .output(
      type({
        'results?': type(
          type({
            'display_priorities?': type({
              'CA?': 'number.integer',
              'AE?': 'number.integer',
              'AR?': 'number.integer',
              'AT?': 'number.integer',
              'AU?': 'number.integer',
              'BE?': 'number.integer',
              'BO?': 'number.integer',
              'BR?': 'number.integer',
              'BG?': 'number.integer',
              'CH?': 'number.integer',
              'CL?': 'number.integer',
              'CO?': 'number.integer',
              'CR?': 'number.integer',
              'CZ?': 'number.integer',
              'DE?': 'number.integer',
              'DK?': 'number.integer',
              'EC?': 'number.integer',
              'EE?': 'number.integer',
              'EG?': 'number.integer',
              'ES?': 'number.integer',
              'FI?': 'number.integer',
              'FR?': 'number.integer',
              'GB?': 'number.integer',
              'GR?': 'number.integer',
              'GT?': 'number.integer',
              'HK?': 'number.integer',
              'HN?': 'number.integer',
              'HU?': 'number.integer',
              'ID?': 'number.integer',
              'IE?': 'number.integer',
              'IN?': 'number.integer',
              'IT?': 'number.integer',
              'JP?': 'number.integer',
              'LT?': 'number.integer',
              'LV?': 'number.integer',
              'MX?': 'number.integer',
              'MY?': 'number.integer',
              'NL?': 'number.integer',
              'NO?': 'number.integer',
              'NZ?': 'number.integer',
              'PE?': 'number.integer',
              'PH?': 'number.integer',
              'PL?': 'number.integer',
              'PT?': 'number.integer',
              'PY?': 'number.integer',
              'RU?': 'number.integer',
              'SA?': 'number.integer',
              'SE?': 'number.integer',
              'SG?': 'number.integer',
              'SK?': 'number.integer',
              'TH?': 'number.integer',
              'TR?': 'number.integer',
              'TW?': 'number.integer',
              'US?': 'number.integer',
              'VE?': 'number.integer',
              'ZA?': 'number.integer',
              'SI?': 'number.integer',
              'CV?': 'number.integer',
              'GH?': 'number.integer',
              'MU?': 'number.integer',
              'MZ?': 'number.integer',
              'UG?': 'number.integer',
              'IL?': 'number.integer',
            }),
            'display_priority?': 'number.integer',
            'logo_path?': 'string',
            'provider_name?': 'string',
            'provider_id?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
