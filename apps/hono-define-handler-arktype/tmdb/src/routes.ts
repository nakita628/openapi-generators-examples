import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const Sec0SecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  'x-bearer-format': 'bearer',
}

export const get3AuthenticationHandler = defineHandler({
  response: {
    '~standard': type({
      'success?': 'boolean',
      'status_code?': 'number.integer',
      'status_message?': 'string',
    })['~standard'],
  },
})

export const get3AccountAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'session_id?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const post3AccountAccountIdFavoriteHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'session_id?': 'string' })['~standard'] },
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const post3AccountAccountIdWatchlistHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'session_id?': 'string' })['~standard'] },
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const get3AccountAccountIdFavoriteMoviesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'session_id?': 'string',
      'sort_by?': "'created_at.asc' | 'created_at.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3AccountAccountIdFavoriteTvHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'session_id?': 'string',
      'sort_by?': "'created_at.asc' | 'created_at.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3AccountAccountIdListsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'session_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3AccountAccountIdRatedMoviesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'session_id?': 'string',
      'sort_by?': "'created_at.asc' | 'created_at.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3AccountAccountIdRatedTvHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'session_id?': 'string',
      'sort_by?': "'created_at.asc' | 'created_at.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3AccountAccountIdRatedTvEpisodesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'session_id?': 'string',
      'sort_by?': "'created_at.asc' | 'created_at.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3AccountAccountIdWatchlistMoviesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'session_id?': 'string',
      'sort_by?': "'created_at.asc' | 'created_at.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3AccountAccountIdWatchlistTvHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'session_id?': 'string',
      'sort_by?': "'created_at.asc' | 'created_at.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3AuthenticationGuestSessionNewHandler = defineHandler({
  response: {
    '~standard': type({
      'success?': 'boolean',
      'guest_session_id?': 'string',
      'expires_at?': 'string',
    })['~standard'],
  },
})

export const get3AuthenticationTokenNewHandler = defineHandler({
  response: {
    '~standard': type({
      'success?': 'boolean',
      'expires_at?': 'string',
      'request_token?': 'string',
    })['~standard'],
  },
})

export const post3AuthenticationSessionNewHandler = defineHandler({
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean', 'session_id?': 'string' })['~standard'] },
})

export const post3AuthenticationSessionConvert4Handler = defineHandler({
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean', 'session_id?': 'string' })['~standard'] },
})

export const post3AuthenticationTokenValidateWithLoginHandler = defineHandler({
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'success?': 'boolean',
      'expires_at?': 'string',
      'request_token?': 'string',
    })['~standard'],
  },
})

export const delete3AuthenticationSessionHandler = defineHandler({
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const get3CertificationMovieListHandler = defineHandler({
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3CertificationTvListHandler = defineHandler({
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieChangesHandler = defineHandler({
  query: {
    '~standard': type({
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'results?': type(type({ 'id?': 'number.integer', 'adult?': 'boolean' })).array(),
      'page?': 'number.integer',
      'total_pages?': 'number.integer',
      'total_results?': 'number.integer',
    })['~standard'],
  },
})

export const get3PersonChangesHandler = defineHandler({
  query: {
    '~standard': type({
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'results?': type(type({ 'id?': 'number.integer', 'adult?': 'boolean' })).array(),
      'page?': 'number.integer',
      'total_pages?': 'number.integer',
      'total_results?': 'number.integer',
    })['~standard'],
  },
})

export const get3TvChangesHandler = defineHandler({
  query: {
    '~standard': type({
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'results?': type(type({ 'id?': 'number.integer', 'adult?': 'boolean' })).array(),
      'page?': 'number.integer',
      'total_pages?': 'number.integer',
      'total_results?': 'number.integer',
    })['~standard'],
  },
})

export const get3CollectionCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3CollectionCollectionIdImagesHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'include_image_language?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3CollectionCollectionIdTranslationsHandler = defineHandler({
  param: {
    '~standard': type({
      collection_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3CompanyCompanyIdHandler = defineHandler({
  param: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'description?': 'string',
      'headquarters?': 'string',
      'homepage?': 'string',
      'id?': 'number.integer',
      'logo_path?': 'string',
      'name?': 'string',
      'origin_country?': 'string',
      'parent_company?': 'unknown',
    })['~standard'],
  },
})

export const get3CompanyCompanyIdAlternativeNamesHandler = defineHandler({
  param: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'results?': type(type({ 'name?': 'string', 'type?': 'string' })).array(),
    })['~standard'],
  },
})

export const get3CompanyCompanyIdImagesHandler = defineHandler({
  param: {
    '~standard': type({
      company_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3ConfigurationHandler = defineHandler({
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3ConfigurationCountriesHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({ 'iso_3166_1?': 'string', 'english_name?': 'string', 'native_name?': 'string' }),
    ).array()['~standard'],
  },
})

export const get3ConfigurationJobsHandler = defineHandler({
  response: {
    '~standard': type(type({ 'department?': 'string', 'jobs?': 'string[]' })).array()['~standard'],
  },
})

export const get3ConfigurationLanguagesHandler = defineHandler({
  response: {
    '~standard': type(
      type({ 'iso_639_1?': 'string', 'english_name?': 'string', 'name?': 'string' }),
    ).array()['~standard'],
  },
})

export const get3ConfigurationPrimaryTranslationsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const get3ConfigurationTimezonesHandler = defineHandler({
  response: {
    '~standard': type(type({ 'iso_3166_1?': 'string', 'zones?': 'string[]' })).array()['~standard'],
  },
})

export const get3CreditCreditIdHandler = defineHandler({
  param: { '~standard': type({ credit_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3DiscoverMovieHandler = defineHandler({
  query: {
    '~standard': type({
      'certification?': 'string',
      'certification.gte?': 'string',
      'certification.lte?': 'string',
      'certification_country?': 'string',
      'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'primary_release_year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      'vote_average.gte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'vote_average.lte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'vote_count.gte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'vote_count.lte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'watch_region?': 'string',
      'with_cast?': 'string',
      'with_companies?': 'string',
      'with_crew?': 'string',
      'with_genres?': 'string',
      'with_keywords?': 'string',
      'with_origin_country?': 'string',
      'with_original_language?': 'string',
      'with_people?': 'string',
      'with_release_type?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'with_runtime.gte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'with_runtime.lte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'with_watch_monetization_types?': 'string',
      'with_watch_providers?': 'string',
      'without_companies?': 'string',
      'without_genres?': 'string',
      'without_keywords?': 'string',
      'without_watch_providers?': 'string',
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3DiscoverTvHandler = defineHandler({
  query: {
    '~standard': type({
      'air_date.gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'air_date.lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'first_air_date_year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'first_air_date.gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'first_air_date.lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_null_first_air_dates?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'screened_theatrically?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'sort_by?':
        "'first_air_date.asc' | 'first_air_date.desc' | 'name.asc' | 'name.desc' | 'original_name.asc' | 'original_name.desc' | 'popularity.asc' | 'popularity.desc' | 'vote_average.asc' | 'vote_average.desc' | 'vote_count.asc' | 'vote_count.desc'",
      'timezone?': 'string',
      'vote_average.gte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'vote_average.lte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'vote_count.gte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'vote_count.lte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'watch_region?': 'string',
      'with_companies?': 'string',
      'with_genres?': 'string',
      'with_keywords?': 'string',
      'with_networks?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'with_origin_country?': 'string',
      'with_original_language?': 'string',
      'with_runtime.gte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'with_runtime.lte?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'with_status?': 'string',
      'with_watch_monetization_types?': 'string',
      'with_watch_providers?': 'string',
      'without_companies?': 'string',
      'without_genres?': 'string',
      'without_keywords?': 'string',
      'without_watch_providers?': 'string',
      'with_type?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3FindExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      external_source:
        "'imdb_id' | 'facebook_id' | 'instagram_id' | 'tvdb_id' | 'tiktok_id' | 'twitter_id' | 'wikidata_id' | 'youtube_id'",
      'language?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3GenreMovieListHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'genres?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
    })['~standard'],
  },
})

export const get3GenreTvListHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'genres?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
    })['~standard'],
  },
})

export const get3GuestSessionGuestSessionIdRatedMoviesHandler = defineHandler({
  param: { '~standard': type({ guest_session_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': "'created_at.asc' | 'created_at.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3GuestSessionGuestSessionIdRatedTvHandler = defineHandler({
  param: { '~standard': type({ guest_session_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': "'created_at.asc' | 'created_at.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3GuestSessionGuestSessionIdRatedTvEpisodesHandler = defineHandler({
  param: { '~standard': type({ guest_session_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': "'created_at.asc' | 'created_at.desc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3KeywordKeywordIdHandler = defineHandler({
  param: {
    '~standard': type({
      keyword_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({ 'id?': 'number.integer', 'name?': 'string' })['~standard'] },
})

export const get3KeywordKeywordIdMoviesHandler = defineHandler({
  param: { '~standard': type({ keyword_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const post3ListListIdAddItemHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ session_id: 'string' })['~standard'] },
  json: { '~standard': type({ 'RAW_BODY?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const get3ListListIdItemStatusHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'movie_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'id?': 'number.integer', 'item_present?': 'boolean' })['~standard'],
  },
})

export const post3ListListIdClearHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      session_id: 'string',
      confirm: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const post3ListHandler = defineHandler({
  query: { '~standard': type({ session_id: 'string' })['~standard'] },
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'status_message?': 'string',
      'success?': 'boolean',
      'status_code?': 'number.integer',
      'list_id?': 'number.integer',
    })['~standard'],
  },
})

export const get3ListListIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const delete3ListListIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ session_id: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const post3ListListIdRemoveItemHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ session_id: 'string' })['~standard'] },
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const get3MovieNowPlayingHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'region?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MoviePopularHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'region?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieTopRatedHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'region?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieUpcomingHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'region?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'append_to_response?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdAccountStatesHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'session_id?': 'string', 'guest_session_id?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'favorite?': 'boolean',
      'rated?': type({ 'value?': 'number.integer' }),
      'watchlist?': 'boolean',
    })['~standard'],
  },
})

export const get3MovieMovieIdAlternativeTitlesHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'country?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'titles?': type(
        type({ 'iso_3166_1?': 'string', 'title?': 'string', 'type?': 'string' }),
      ).array(),
    })['~standard'],
  },
})

export const get3MovieMovieIdChangesHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdCreditsHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdExternalIdsHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'imdb_id?': 'string',
      'wikidata_id?': 'unknown',
      'facebook_id?': 'string',
      'instagram_id?': 'unknown',
      'twitter_id?': 'unknown',
    })['~standard'],
  },
})

export const get3MovieMovieIdImagesHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'include_image_language?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdKeywordsHandler = defineHandler({
  param: { '~standard': type({ movie_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'keywords?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
    })['~standard'],
  },
})

export const get3MovieLatestHandler = defineHandler({
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdListsHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdRecommendationsHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const get3MovieMovieIdReleaseDatesHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdReviewsHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdSimilarHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdTranslationsHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdVideosHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3MovieMovieIdWatchProvidersHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const post3MovieMovieIdRatingHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'guest_session_id?': 'string', 'session_id?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const delete3MovieMovieIdRatingHandler = defineHandler({
  param: {
    '~standard': type({
      movie_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'guest_session_id?': 'string', 'session_id?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'content-type?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const get3NetworkNetworkIdHandler = defineHandler({
  param: {
    '~standard': type({
      network_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'headquarters?': 'string',
      'homepage?': 'string',
      'id?': 'number.integer',
      'logo_path?': 'string',
      'name?': 'string',
      'origin_country?': 'string',
    })['~standard'],
  },
})

export const get3NetworkNetworkIdAlternativeNamesHandler = defineHandler({
  param: {
    '~standard': type({
      network_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'results?': type(type({ 'name?': 'string', 'type?': 'string' })).array(),
    })['~standard'],
  },
})

export const get3NetworkNetworkIdImagesHandler = defineHandler({
  param: {
    '~standard': type({
      network_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonPopularHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonPersonIdHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'append_to_response?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonPersonIdChangesHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonPersonIdCombinedCreditsHandler = defineHandler({
  param: { '~standard': type({ person_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonPersonIdExternalIdsHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonPersonIdImagesHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonLatestHandler = defineHandler({
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonPersonIdMovieCreditsHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonPersonIdTvCreditsHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonPersonIdTaggedImagesHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3PersonPersonIdTranslationsHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3ReviewReviewIdHandler = defineHandler({
  param: { '~standard': type({ review_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3SearchCollectionHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'region?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3SearchCompanyHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3SearchKeywordHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'page?': 'number.integer',
      'results?': type(type({ 'id?': 'number.integer', 'name?': 'string' })).array(),
      'total_pages?': 'number.integer',
      'total_results?': 'number.integer',
    })['~standard'],
  },
})

export const get3SearchMovieHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': 'string',
      'primary_release_year?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'region?': 'string',
      'year?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3SearchMultiHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3SearchPersonHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3SearchTvHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'first_air_date_year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'include_adult?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'year?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TrendingAllTimeWindowHandler = defineHandler({
  param: { '~standard': type({ time_window: "'day' | 'week'" })['~standard'] },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TrendingMovieTimeWindowHandler = defineHandler({
  param: { '~standard': type({ time_window: "'day' | 'week'" })['~standard'] },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TrendingPersonTimeWindowHandler = defineHandler({
  param: { '~standard': type({ time_window: "'day' | 'week'" })['~standard'] },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TrendingTvTimeWindowHandler = defineHandler({
  param: { '~standard': type({ time_window: "'day' | 'week'" })['~standard'] },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvAiringTodayHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'timezone?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvOnTheAirHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'timezone?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvPopularHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvTopRatedHandler = defineHandler({
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'append_to_response?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdAccountStatesHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'session_id?': 'string', 'guest_session_id?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'favorite?': 'boolean',
      'rated?': type({ 'value?': 'number.integer' }),
      'watchlist?': 'boolean',
    })['~standard'],
  },
})

export const get3TvSeriesIdAggregateCreditsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
            type({ 'credit_id?': 'string', 'job?': 'string', 'episode_count?': 'number.integer' }),
          ).array(),
          'department?': 'string',
          'total_episode_count?': 'number.integer',
        }),
      ).array(),
      'id?': 'number.integer',
    })['~standard'],
  },
})

export const get3TvSeriesIdAlternativeTitlesHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'results?': type(
        type({ 'iso_3166_1?': 'string', 'title?': 'string', 'type?': 'string' }),
      ).array(),
    })['~standard'],
  },
})

export const get3TvSeriesIdChangesHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'end_date?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start_date?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdContentRatingsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'results?': type(
        type({ 'descriptors?': 'unknown[]', 'iso_3166_1?': 'string', 'rating?': 'string' }),
      ).array(),
      'id?': 'number.integer',
    })['~standard'],
  },
})

export const get3TvSeriesIdCreditsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdEpisodeGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdExternalIdsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdImagesHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'include_image_language?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdKeywordsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'results?': type(type({ 'name?': 'string', 'id?': 'number.integer' })).array(),
    })['~standard'],
  },
})

export const get3TvLatestHandler = defineHandler({
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdListsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdRecommendationsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdReviewsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdScreenedTheatricallyHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'results?': type(
        type({
          'id?': 'number.integer',
          'episode_number?': 'number.integer',
          'season_number?': 'number.integer',
        }),
      ).array(),
    })['~standard'],
  },
})

export const get3TvSeriesIdSimilarHandler = defineHandler({
  param: { '~standard': type({ series_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'language?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdTranslationsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdVideosHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'include_video_language?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdWatchProvidersHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const post3TvSeriesIdRatingHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'guest_session_id?': 'string', 'session_id?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const delete3TvSeriesIdRatingHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'guest_session_id?': 'string', 'session_id?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'content-type?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'append_to_response?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberAccountStatesHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'session_id?': 'string', 'guest_session_id?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'results?': type(
        type({
          'id?': 'number.integer',
          'episode_number?': 'number.integer',
          'rated?': type({ 'value?': 'number.integer' }),
        }),
      ).array(),
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberAggregateCreditsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
            type({ 'credit_id?': 'string', 'job?': 'string', 'episode_count?': 'number.integer' }),
          ).array(),
          'department?': 'string',
          'total_episode_count?': 'number.integer',
        }),
      ).array(),
      'id?': 'number.integer',
    })['~standard'],
  },
})

export const get3TvSeasonSeasonIdChangesHandler = defineHandler({
  param: {
    '~standard': type({
      season_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'end_date?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start_date?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberCreditsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberExternalIdsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'number.integer',
      'freebase_mid?': 'string',
      'freebase_id?': 'string',
      'tvdb_id?': 'number.integer',
      'tvrage_id?': 'unknown',
      'wikidata_id?': 'string',
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberImagesHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'include_image_language?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberTranslationsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberVideosHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'include_video_language?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberWatchProvidersHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      episode_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'append_to_response?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberAccountStatesHandler =
  defineHandler({
    param: {
      '~standard': type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    query: {
      '~standard': type({ 'session_id?': 'string', 'guest_session_id?': 'string' })['~standard'],
    },
    response: {
      '~standard': type({
        'id?': 'number.integer',
        'favorite?': 'boolean',
        'rated?': type({ 'value?': 'number.integer' }),
        'watchlist?': 'boolean',
      })['~standard'],
    },
  })

export const get3TvEpisodeEpisodeIdChangesHandler = defineHandler({
  param: {
    '~standard': type({
      episode_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'changes?': type(
        type({
          'key?': 'string',
          'items?': type(
            type({ 'id?': 'string', 'action?': 'string', 'time?': 'string', 'value?': 'string' }),
          ).array(),
        }),
      ).array(),
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberCreditsHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      episode_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberExternalIdsHandler = defineHandler(
  {
    param: {
      '~standard': type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: 'string',
      })['~standard'],
    },
    response: {
      '~standard': type({
        'id?': 'number.integer',
        'imdb_id?': 'string',
        'freebase_mid?': 'string',
        'freebase_id?': 'string',
        'tvdb_id?': 'number.integer',
        'tvrage_id?': 'number.integer',
        'wikidata_id?': 'string',
      })['~standard'],
    },
  },
)

export const get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberImagesHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      episode_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'include_image_language?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberTranslationsHandler =
  defineHandler({
    param: {
      '~standard': type({
        series_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        season_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        episode_number: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    response: {
      '~standard': type({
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
      })['~standard'],
    },
  })

export const get3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberVideosHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      episode_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'include_video_language?': 'string', 'language?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const post3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      episode_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'guest_session_id?': 'string', 'session_id?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': type({ RAW_BODY: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const delete3TvSeriesIdSeasonSeasonNumberEpisodeEpisodeNumberRatingHandler = defineHandler({
  param: {
    '~standard': type({
      series_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      season_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      episode_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'guest_session_id?': 'string', 'session_id?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'content-type?': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'status_code?': 'number.integer', 'status_message?': 'string' })[
      '~standard'
    ],
  },
})

export const get3TvEpisodeGroupTvEpisodeGroupIdHandler = defineHandler({
  param: { '~standard': type({ tv_episode_group_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3WatchProvidersRegionsHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'results?': type(
        type({ 'iso_3166_1?': 'string', 'english_name?': 'string', 'native_name?': 'string' }),
      ).array(),
    })['~standard'],
  },
})

export const get3WatchProvidersMovieHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string', 'watch_region?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const get3WatchProvidersTvHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string', 'watch_region?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})
