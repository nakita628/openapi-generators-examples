import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ cinema_name: Schema.String })),
})

export const getApiV1CinemaScheduleSearchMovieTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })),
})

export const getApiV1CinemaScheduleSearchallParamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })),
})

export const getApiV1CinemaSheduleShowtimeSearchMovieTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })),
})

export const getApiV1CinemaSheduleShowtimeSearchallParamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })),
})

export const getApiV1CinemaSearchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiV1CompanyCreditsSearchMovieTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })),
})

export const getApiV1CompanyCreditsSearchallParamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })),
})

export const getApiV1CompanySearchCompanyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company_name: Schema.String })),
})

export const getApiV1FilmographyTypeSearchFilmographyDescriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filmography_description: Schema.String })),
})

export const getApiV1FilmographySearchMovieTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })),
})

export const getApiV1FilmographySearchallParamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })),
})

export const getApiV1GenreTypeSearchGenreDescriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ genre_description: Schema.String })),
})

export const getApiV1GenreSearchMovieTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })),
})

export const getApiV1GenreSearchallMovieGenreTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ movie_genre_type: Schema.String })),
})

export const getApiV1JobSearchJobTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_title: Schema.String })),
})

export const getApiV1JobSearchallCompanyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ company_name: Schema.String })),
})

export const getApiV1MediaSearchMovieTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })),
})

export const getApiV1MediaSearchallUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
})

export const getApiV1MovieCastSearchMovieTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })),
})

export const getApiV1MovieCastSearchallParamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })),
})

export const getApiV1MovieSearchMovieTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })),
})

export const getApiV1NewsSearchTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ title: Schema.String })),
})

export const getApiV1PeopleSearchUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String })),
})

export const getApiV1ShowtimeSearchallParamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })),
})

export const getApiV1WatchlistSearchMovieTitleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ movie_title: Schema.String })),
})

export const getApiV1WatchlistSearchallParamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.String })),
})
