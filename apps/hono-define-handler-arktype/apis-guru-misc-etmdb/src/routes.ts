import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const Oauth2SecurityScheme = {
  description: 'OAuth2.0 Authorization for the EtMDB API',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://etmdb.com/api/oauth/authorize/',
      scopes: {
        admin: 'Grants read and write access to administrative information',
        groups: 'Grants access to groups',
        read: 'Grants read access',
        write: 'Grants write access',
      },
      tokenUrl: 'https://etmdb.com/api/oauth/token/',
    },
  },
  type: 'oauth2',
}

export const getApiV1CinemaDetailSearchCinemaNameHandler = defineHandler({
  param: { '~standard': type({ cinema_name: 'string' })['~standard'] },
})

export const getApiV1CinemaScheduleSearchMovieTitleHandler = defineHandler({
  param: { '~standard': type({ movie_title: 'string' })['~standard'] },
})

export const getApiV1CinemaScheduleSearchallParamHandler = defineHandler({
  param: { '~standard': type({ param: 'string' })['~standard'] },
})

export const getApiV1CinemaSheduleShowtimeSearchMovieTitleHandler = defineHandler({
  param: { '~standard': type({ movie_title: 'string' })['~standard'] },
})

export const getApiV1CinemaSheduleShowtimeSearchallParamHandler = defineHandler({
  param: { '~standard': type({ param: 'string' })['~standard'] },
})

export const getApiV1CinemaSearchIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiV1CompanyCreditsSearchMovieTitleHandler = defineHandler({
  param: { '~standard': type({ movie_title: 'string' })['~standard'] },
})

export const getApiV1CompanyCreditsSearchallParamHandler = defineHandler({
  param: { '~standard': type({ param: 'string' })['~standard'] },
})

export const getApiV1CompanySearchCompanyNameHandler = defineHandler({
  param: { '~standard': type({ company_name: 'string' })['~standard'] },
})

export const getApiV1FilmographyTypeSearchFilmographyDescriptionHandler = defineHandler({
  param: { '~standard': type({ filmography_description: 'string' })['~standard'] },
})

export const getApiV1FilmographySearchMovieTitleHandler = defineHandler({
  param: { '~standard': type({ movie_title: 'string' })['~standard'] },
})

export const getApiV1FilmographySearchallParamHandler = defineHandler({
  param: { '~standard': type({ param: 'string' })['~standard'] },
})

export const getApiV1GenreTypeSearchGenreDescriptionHandler = defineHandler({
  param: { '~standard': type({ genre_description: 'string' })['~standard'] },
})

export const getApiV1GenreSearchMovieTitleHandler = defineHandler({
  param: { '~standard': type({ movie_title: 'string' })['~standard'] },
})

export const getApiV1GenreSearchallMovieGenreTypeHandler = defineHandler({
  param: { '~standard': type({ movie_genre_type: 'string' })['~standard'] },
})

export const getApiV1JobSearchJobTitleHandler = defineHandler({
  param: { '~standard': type({ job_title: 'string' })['~standard'] },
})

export const getApiV1JobSearchallCompanyNameHandler = defineHandler({
  param: { '~standard': type({ company_name: 'string' })['~standard'] },
})

export const getApiV1MediaSearchMovieTitleHandler = defineHandler({
  param: { '~standard': type({ movie_title: 'string' })['~standard'] },
})

export const getApiV1MediaSearchallUserHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
})

export const getApiV1MovieCastSearchMovieTitleHandler = defineHandler({
  param: { '~standard': type({ movie_title: 'string' })['~standard'] },
})

export const getApiV1MovieCastSearchallParamHandler = defineHandler({
  param: { '~standard': type({ param: 'string' })['~standard'] },
})

export const getApiV1MovieSearchMovieTitleHandler = defineHandler({
  param: { '~standard': type({ movie_title: 'string' })['~standard'] },
})

export const getApiV1NewsSearchTitleHandler = defineHandler({
  param: { '~standard': type({ title: 'string' })['~standard'] },
})

export const getApiV1PeopleSearchUserHandler = defineHandler({
  param: { '~standard': type({ user: 'string' })['~standard'] },
})

export const getApiV1ShowtimeSearchallParamHandler = defineHandler({
  param: { '~standard': type({ param: 'string' })['~standard'] },
})

export const getApiV1WatchlistSearchMovieTitleHandler = defineHandler({
  param: { '~standard': type({ movie_title: 'string' })['~standard'] },
})

export const getApiV1WatchlistSearchallParamHandler = defineHandler({
  param: { '~standard': type({ param: 'string' })['~standard'] },
})
