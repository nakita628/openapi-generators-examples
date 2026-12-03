import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cinema-detail/search/:cinema_name',
    tbValidator('param', Type.Object({ cinema_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-schedule/search/:movie_title',
    tbValidator('param', Type.Object({ movie_title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-schedule/searchall/:param',
    tbValidator('param', Type.Object({ param: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-shedule-showtime/search/:movie_title',
    tbValidator('param', Type.Object({ movie_title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema-shedule-showtime/searchall/:param',
    tbValidator('param', Type.Object({ param: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/cinema/search/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company-credits/search/:movie_title',
    tbValidator('param', Type.Object({ movie_title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company-credits/searchall/:param',
    tbValidator('param', Type.Object({ param: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/company/search/:company_name',
    tbValidator('param', Type.Object({ company_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography-type/search/:filmography_description',
    tbValidator('param', Type.Object({ filmography_description: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography/search/:movie_title',
    tbValidator('param', Type.Object({ movie_title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filmography/searchall/:param',
    tbValidator('param', Type.Object({ param: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre-type/search/:genre_description',
    tbValidator('param', Type.Object({ genre_description: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre/search/:movie_title',
    tbValidator('param', Type.Object({ movie_title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genre/searchall/:movie_genre_type',
    tbValidator('param', Type.Object({ movie_genre_type: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/job/search/:job_title',
    tbValidator('param', Type.Object({ job_title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/job/searchall/:company_name',
    tbValidator('param', Type.Object({ company_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media/search/:movie_title',
    tbValidator('param', Type.Object({ movie_title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/media/searchall/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie-cast/search/:movie_title',
    tbValidator('param', Type.Object({ movie_title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie-cast/searchall/:param',
    tbValidator('param', Type.Object({ param: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/movie/search/:movie_title',
    tbValidator('param', Type.Object({ movie_title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/news/search/:title',
    tbValidator('param', Type.Object({ title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/people/search/:user',
    tbValidator('param', Type.Object({ user: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/showtime/searchall/:param',
    tbValidator('param', Type.Object({ param: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watchlist/search/:movie_title',
    tbValidator('param', Type.Object({ movie_title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/watchlist/searchall/:param',
    tbValidator('param', Type.Object({ param: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
