import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CinemaDetailSearchCinemaName: t.procedure
    .input(type({ cinema_name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaScheduleSearchMovieTitle: t.procedure
    .input(type({ movie_title: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaScheduleSearchallParam: t.procedure.input(type({ param: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CinemaSheduleShowtimeSearchMovieTitle: t.procedure
    .input(type({ movie_title: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSheduleShowtimeSearchallParam: t.procedure
    .input(type({ param: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSearchId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyCreditsSearchMovieTitle: t.procedure
    .input(type({ movie_title: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyCreditsSearchallParam: t.procedure.input(type({ param: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanySearchCompanyName: t.procedure
    .input(type({ company_name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographyTypeSearchFilmographyDescription: t.procedure
    .input(type({ filmography_description: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographySearchMovieTitle: t.procedure
    .input(type({ movie_title: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographySearchallParam: t.procedure.input(type({ param: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1GenreTypeSearchGenreDescription: t.procedure
    .input(type({ genre_description: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenreSearchMovieTitle: t.procedure.input(type({ movie_title: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1GenreSearchallMovieGenreType: t.procedure
    .input(type({ movie_genre_type: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1JobSearchJobTitle: t.procedure.input(type({ job_title: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1JobSearchallCompanyName: t.procedure.input(type({ company_name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MediaSearchMovieTitle: t.procedure.input(type({ movie_title: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MediaSearchallUser: t.procedure.input(type({ user: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MovieCastSearchMovieTitle: t.procedure
    .input(type({ movie_title: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MovieCastSearchallParam: t.procedure.input(type({ param: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MovieSearchMovieTitle: t.procedure.input(type({ movie_title: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1NewsSearchTitle: t.procedure.input(type({ title: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PeopleSearchUser: t.procedure.input(type({ user: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ShowtimeSearchallParam: t.procedure.input(type({ param: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1WatchlistSearchMovieTitle: t.procedure
    .input(type({ movie_title: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchlistSearchallParam: t.procedure.input(type({ param: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
