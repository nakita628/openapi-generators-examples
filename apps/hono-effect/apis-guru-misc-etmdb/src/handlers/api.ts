import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cinema-detail/search/:cinema_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cinema_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-schedule/search/:movie_title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-schedule/searchall/:param',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-shedule-showtime/search/:movie_title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-shedule-showtime/searchall/:param',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema/search/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company-credits/search/:movie_title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company-credits/searchall/:param',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/:company_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ company_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography-type/search/:filmography_description',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ filmography_description: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography/search/:movie_title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography/searchall/:param',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre-type/search/:genre_description',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ genre_description: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre/search/:movie_title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre/searchall/:movie_genre_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ movie_genre_type: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/job/search/:job_title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/job/searchall/:company_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ company_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media/search/:movie_title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media/searchall/:user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie-cast/search/:movie_title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie-cast/searchall/:param',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie/search/:movie_title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/news/search/:title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/people/search/:user',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/showtime/searchall/:param',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watchlist/search/:movie_title',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watchlist/searchall/:param',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
