import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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
  param: v.object({ cinema_name: v.string() }),
})

export const getApiV1CinemaScheduleSearchMovieTitleHandler = defineHandler({
  param: v.object({ movie_title: v.string() }),
})

export const getApiV1CinemaScheduleSearchallParamHandler = defineHandler({
  param: v.object({ param: v.string() }),
})

export const getApiV1CinemaSheduleShowtimeSearchMovieTitleHandler = defineHandler({
  param: v.object({ movie_title: v.string() }),
})

export const getApiV1CinemaSheduleShowtimeSearchallParamHandler = defineHandler({
  param: v.object({ param: v.string() }),
})

export const getApiV1CinemaSearchIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getApiV1CompanyCreditsSearchMovieTitleHandler = defineHandler({
  param: v.object({ movie_title: v.string() }),
})

export const getApiV1CompanyCreditsSearchallParamHandler = defineHandler({
  param: v.object({ param: v.string() }),
})

export const getApiV1CompanySearchCompanyNameHandler = defineHandler({
  param: v.object({ company_name: v.string() }),
})

export const getApiV1FilmographyTypeSearchFilmographyDescriptionHandler = defineHandler({
  param: v.object({ filmography_description: v.string() }),
})

export const getApiV1FilmographySearchMovieTitleHandler = defineHandler({
  param: v.object({ movie_title: v.string() }),
})

export const getApiV1FilmographySearchallParamHandler = defineHandler({
  param: v.object({ param: v.string() }),
})

export const getApiV1GenreTypeSearchGenreDescriptionHandler = defineHandler({
  param: v.object({ genre_description: v.string() }),
})

export const getApiV1GenreSearchMovieTitleHandler = defineHandler({
  param: v.object({ movie_title: v.string() }),
})

export const getApiV1GenreSearchallMovieGenreTypeHandler = defineHandler({
  param: v.object({ movie_genre_type: v.string() }),
})

export const getApiV1JobSearchJobTitleHandler = defineHandler({
  param: v.object({ job_title: v.string() }),
})

export const getApiV1JobSearchallCompanyNameHandler = defineHandler({
  param: v.object({ company_name: v.string() }),
})

export const getApiV1MediaSearchMovieTitleHandler = defineHandler({
  param: v.object({ movie_title: v.string() }),
})

export const getApiV1MediaSearchallUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
})

export const getApiV1MovieCastSearchMovieTitleHandler = defineHandler({
  param: v.object({ movie_title: v.string() }),
})

export const getApiV1MovieCastSearchallParamHandler = defineHandler({
  param: v.object({ param: v.string() }),
})

export const getApiV1MovieSearchMovieTitleHandler = defineHandler({
  param: v.object({ movie_title: v.string() }),
})

export const getApiV1NewsSearchTitleHandler = defineHandler({
  param: v.object({ title: v.string() }),
})

export const getApiV1PeopleSearchUserHandler = defineHandler({
  param: v.object({ user: v.string() }),
})

export const getApiV1ShowtimeSearchallParamHandler = defineHandler({
  param: v.object({ param: v.string() }),
})

export const getApiV1WatchlistSearchMovieTitleHandler = defineHandler({
  param: v.object({ movie_title: v.string() }),
})

export const getApiV1WatchlistSearchallParamHandler = defineHandler({
  param: v.object({ param: v.string() }),
})
