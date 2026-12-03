import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
  param: z.object({ cinema_name: z.string() }),
})

export const getApiV1CinemaScheduleSearchMovieTitleHandler = defineHandler({
  param: z.object({ movie_title: z.string() }),
})

export const getApiV1CinemaScheduleSearchallParamHandler = defineHandler({
  param: z.object({ param: z.string() }),
})

export const getApiV1CinemaSheduleShowtimeSearchMovieTitleHandler = defineHandler({
  param: z.object({ movie_title: z.string() }),
})

export const getApiV1CinemaSheduleShowtimeSearchallParamHandler = defineHandler({
  param: z.object({ param: z.string() }),
})

export const getApiV1CinemaSearchIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getApiV1CompanyCreditsSearchMovieTitleHandler = defineHandler({
  param: z.object({ movie_title: z.string() }),
})

export const getApiV1CompanyCreditsSearchallParamHandler = defineHandler({
  param: z.object({ param: z.string() }),
})

export const getApiV1CompanySearchCompanyNameHandler = defineHandler({
  param: z.object({ company_name: z.string() }),
})

export const getApiV1FilmographyTypeSearchFilmographyDescriptionHandler = defineHandler({
  param: z.object({ filmography_description: z.string() }),
})

export const getApiV1FilmographySearchMovieTitleHandler = defineHandler({
  param: z.object({ movie_title: z.string() }),
})

export const getApiV1FilmographySearchallParamHandler = defineHandler({
  param: z.object({ param: z.string() }),
})

export const getApiV1GenreTypeSearchGenreDescriptionHandler = defineHandler({
  param: z.object({ genre_description: z.string() }),
})

export const getApiV1GenreSearchMovieTitleHandler = defineHandler({
  param: z.object({ movie_title: z.string() }),
})

export const getApiV1GenreSearchallMovieGenreTypeHandler = defineHandler({
  param: z.object({ movie_genre_type: z.string() }),
})

export const getApiV1JobSearchJobTitleHandler = defineHandler({
  param: z.object({ job_title: z.string() }),
})

export const getApiV1JobSearchallCompanyNameHandler = defineHandler({
  param: z.object({ company_name: z.string() }),
})

export const getApiV1MediaSearchMovieTitleHandler = defineHandler({
  param: z.object({ movie_title: z.string() }),
})

export const getApiV1MediaSearchallUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
})

export const getApiV1MovieCastSearchMovieTitleHandler = defineHandler({
  param: z.object({ movie_title: z.string() }),
})

export const getApiV1MovieCastSearchallParamHandler = defineHandler({
  param: z.object({ param: z.string() }),
})

export const getApiV1MovieSearchMovieTitleHandler = defineHandler({
  param: z.object({ movie_title: z.string() }),
})

export const getApiV1NewsSearchTitleHandler = defineHandler({
  param: z.object({ title: z.string() }),
})

export const getApiV1PeopleSearchUserHandler = defineHandler({
  param: z.object({ user: z.string() }),
})

export const getApiV1ShowtimeSearchallParamHandler = defineHandler({
  param: z.object({ param: z.string() }),
})

export const getApiV1WatchlistSearchMovieTitleHandler = defineHandler({
  param: z.object({ movie_title: z.string() }),
})

export const getApiV1WatchlistSearchallParamHandler = defineHandler({
  param: z.object({ param: z.string() }),
})
