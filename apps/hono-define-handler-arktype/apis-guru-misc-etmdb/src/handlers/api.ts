import { Hono } from 'hono'
import {
  getApiV1CinemaDetailSearchCinemaNameHandler,
  getApiV1CinemaScheduleSearchMovieTitleHandler,
  getApiV1CinemaScheduleSearchallParamHandler,
  getApiV1CinemaSheduleShowtimeSearchMovieTitleHandler,
  getApiV1CinemaSheduleShowtimeSearchallParamHandler,
  getApiV1CinemaSearchIdHandler,
  getApiV1CompanyCreditsSearchMovieTitleHandler,
  getApiV1CompanyCreditsSearchallParamHandler,
  getApiV1CompanySearchCompanyNameHandler,
  getApiV1FilmographyTypeSearchFilmographyDescriptionHandler,
  getApiV1FilmographySearchMovieTitleHandler,
  getApiV1FilmographySearchallParamHandler,
  getApiV1GenreTypeSearchGenreDescriptionHandler,
  getApiV1GenreSearchMovieTitleHandler,
  getApiV1GenreSearchallMovieGenreTypeHandler,
  getApiV1JobSearchJobTitleHandler,
  getApiV1JobSearchallCompanyNameHandler,
  getApiV1MediaSearchMovieTitleHandler,
  getApiV1MediaSearchallUserHandler,
  getApiV1MovieCastSearchMovieTitleHandler,
  getApiV1MovieCastSearchallParamHandler,
  getApiV1MovieSearchMovieTitleHandler,
  getApiV1NewsSearchTitleHandler,
  getApiV1PeopleSearchUserHandler,
  getApiV1ShowtimeSearchallParamHandler,
  getApiV1WatchlistSearchMovieTitleHandler,
  getApiV1WatchlistSearchallParamHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cinema-detail/search/:cinema_name',
    getApiV1CinemaDetailSearchCinemaNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/cinema-schedule/search/:movie_title',
    getApiV1CinemaScheduleSearchMovieTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/cinema-schedule/searchall/:param',
    getApiV1CinemaScheduleSearchallParamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/cinema-shedule-showtime/search/:movie_title',
    getApiV1CinemaSheduleShowtimeSearchMovieTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/cinema-shedule-showtime/searchall/:param',
    getApiV1CinemaSheduleShowtimeSearchallParamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/cinema/search/:id',
    getApiV1CinemaSearchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company-credits/search/:movie_title',
    getApiV1CompanyCreditsSearchMovieTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company-credits/searchall/:param',
    getApiV1CompanyCreditsSearchallParamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company/search/:company_name',
    getApiV1CompanySearchCompanyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/filmography-type/search/:filmography_description',
    getApiV1FilmographyTypeSearchFilmographyDescriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/filmography/search/:movie_title',
    getApiV1FilmographySearchMovieTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/filmography/searchall/:param',
    getApiV1FilmographySearchallParamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/genre-type/search/:genre_description',
    getApiV1GenreTypeSearchGenreDescriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/genre/search/:movie_title',
    getApiV1GenreSearchMovieTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/genre/searchall/:movie_genre_type',
    getApiV1GenreSearchallMovieGenreTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/job/search/:job_title',
    getApiV1JobSearchJobTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/job/searchall/:company_name',
    getApiV1JobSearchallCompanyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/media/search/:movie_title',
    getApiV1MediaSearchMovieTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/media/searchall/:user',
    getApiV1MediaSearchallUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/movie-cast/search/:movie_title',
    getApiV1MovieCastSearchMovieTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/movie-cast/searchall/:param',
    getApiV1MovieCastSearchallParamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/movie/search/:movie_title',
    getApiV1MovieSearchMovieTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/news/search/:title',
    getApiV1NewsSearchTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/people/search/:user',
    getApiV1PeopleSearchUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/showtime/searchall/:param',
    getApiV1ShowtimeSearchallParamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watchlist/search/:movie_title',
    getApiV1WatchlistSearchMovieTitleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watchlist/searchall/:param',
    getApiV1WatchlistSearchallParamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
