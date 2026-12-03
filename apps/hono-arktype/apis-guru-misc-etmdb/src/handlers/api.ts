import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cinema-detail/search/:cinema_name',
    sValidator('param', type({ cinema_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-schedule/search/:movie_title',
    sValidator('param', type({ movie_title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-schedule/searchall/:param',
    sValidator('param', type({ param: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-shedule-showtime/search/:movie_title',
    sValidator('param', type({ movie_title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-shedule-showtime/searchall/:param',
    sValidator('param', type({ param: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/cinema/search/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/company-credits/search/:movie_title',
    sValidator('param', type({ movie_title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company-credits/searchall/:param',
    sValidator('param', type({ param: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/:company_name',
    sValidator('param', type({ company_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography-type/search/:filmography_description',
    sValidator('param', type({ filmography_description: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography/search/:movie_title',
    sValidator('param', type({ movie_title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography/searchall/:param',
    sValidator('param', type({ param: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre-type/search/:genre_description',
    sValidator('param', type({ genre_description: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre/search/:movie_title',
    sValidator('param', type({ movie_title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre/searchall/:movie_genre_type',
    sValidator('param', type({ movie_genre_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/job/search/:job_title',
    sValidator('param', type({ job_title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/job/searchall/:company_name',
    sValidator('param', type({ company_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media/search/:movie_title',
    sValidator('param', type({ movie_title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/media/searchall/:user', sValidator('param', type({ user: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/movie-cast/search/:movie_title',
    sValidator('param', type({ movie_title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie-cast/searchall/:param',
    sValidator('param', type({ param: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie/search/:movie_title',
    sValidator('param', type({ movie_title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/news/search/:title', sValidator('param', type({ title: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/people/search/:user', sValidator('param', type({ user: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/showtime/searchall/:param',
    sValidator('param', type({ param: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watchlist/search/:movie_title',
    sValidator('param', type({ movie_title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watchlist/searchall/:param',
    sValidator('param', type({ param: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
