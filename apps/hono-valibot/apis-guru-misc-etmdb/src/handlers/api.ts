import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cinema-detail/search/:cinema_name',
    sValidator('param', v.object({ cinema_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-schedule/search/:movie_title',
    sValidator('param', v.object({ movie_title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-schedule/searchall/:param',
    sValidator('param', v.object({ param: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-shedule-showtime/search/:movie_title',
    sValidator('param', v.object({ movie_title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-shedule-showtime/searchall/:param',
    sValidator('param', v.object({ param: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/cinema/search/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company-credits/search/:movie_title',
    sValidator('param', v.object({ movie_title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company-credits/searchall/:param',
    sValidator('param', v.object({ param: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/:company_name',
    sValidator('param', v.object({ company_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography-type/search/:filmography_description',
    sValidator('param', v.object({ filmography_description: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography/search/:movie_title',
    sValidator('param', v.object({ movie_title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography/searchall/:param',
    sValidator('param', v.object({ param: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre-type/search/:genre_description',
    sValidator('param', v.object({ genre_description: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre/search/:movie_title',
    sValidator('param', v.object({ movie_title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre/searchall/:movie_genre_type',
    sValidator('param', v.object({ movie_genre_type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/job/search/:job_title',
    sValidator('param', v.object({ job_title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/job/searchall/:company_name',
    sValidator('param', v.object({ company_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media/search/:movie_title',
    sValidator('param', v.object({ movie_title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media/searchall/:user',
    sValidator('param', v.object({ user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie-cast/search/:movie_title',
    sValidator('param', v.object({ movie_title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie-cast/searchall/:param',
    sValidator('param', v.object({ param: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie/search/:movie_title',
    sValidator('param', v.object({ movie_title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/news/search/:title',
    sValidator('param', v.object({ title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/people/search/:user',
    sValidator('param', v.object({ user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/showtime/searchall/:param',
    sValidator('param', v.object({ param: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watchlist/search/:movie_title',
    sValidator('param', v.object({ movie_title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watchlist/searchall/:param',
    sValidator('param', v.object({ param: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
