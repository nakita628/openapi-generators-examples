import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cinema-detail/search/:cinema_name',
    sValidator('param', z.object({ cinema_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-schedule/search/:movie_title',
    sValidator('param', z.object({ movie_title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-schedule/searchall/:param',
    sValidator('param', z.object({ param: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-shedule-showtime/search/:movie_title',
    sValidator('param', z.object({ movie_title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-shedule-showtime/searchall/:param',
    sValidator('param', z.object({ param: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/cinema/search/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company-credits/search/:movie_title',
    sValidator('param', z.object({ movie_title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company-credits/searchall/:param',
    sValidator('param', z.object({ param: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/:company_name',
    sValidator('param', z.object({ company_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography-type/search/:filmography_description',
    sValidator('param', z.object({ filmography_description: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography/search/:movie_title',
    sValidator('param', z.object({ movie_title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography/searchall/:param',
    sValidator('param', z.object({ param: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre-type/search/:genre_description',
    sValidator('param', z.object({ genre_description: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre/search/:movie_title',
    sValidator('param', z.object({ movie_title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre/searchall/:movie_genre_type',
    sValidator('param', z.object({ movie_genre_type: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/job/search/:job_title',
    sValidator('param', z.object({ job_title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/job/searchall/:company_name',
    sValidator('param', z.object({ company_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media/search/:movie_title',
    sValidator('param', z.object({ movie_title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media/searchall/:user',
    sValidator('param', z.object({ user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie-cast/search/:movie_title',
    sValidator('param', z.object({ movie_title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie-cast/searchall/:param',
    sValidator('param', z.object({ param: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie/search/:movie_title',
    sValidator('param', z.object({ movie_title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/news/search/:title',
    sValidator('param', z.object({ title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/people/search/:user',
    sValidator('param', z.object({ user: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/showtime/searchall/:param',
    sValidator('param', z.object({ param: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watchlist/search/:movie_title',
    sValidator('param', z.object({ movie_title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watchlist/searchall/:param',
    sValidator('param', z.object({ param: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
