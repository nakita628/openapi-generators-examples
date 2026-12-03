import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  cinemaDetailSearchReadParams: t.Object({ cinema_name: t.String() }),
  cinemaScheduleSearchReadParams: t.Object({ movie_title: t.String() }),
  cinemaScheduleSearchallReadParams: t.Object({ param: t.String() }),
  cinemaSheduleShowtimeSearchReadParams: t.Object({ movie_title: t.String() }),
  cinemaSheduleShowtimeSearchallReadParams: t.Object({ param: t.String() }),
  cinema_search_readParams: t.Object({ id: t.String() }),
  companyCreditsSearchReadParams: t.Object({ movie_title: t.String() }),
  companyCreditsSearchallReadParams: t.Object({ param: t.String() }),
  company_search_readParams: t.Object({ company_name: t.String() }),
  filmographyTypeSearchReadParams: t.Object({ filmography_description: t.String() }),
  filmography_search_readParams: t.Object({ movie_title: t.String() }),
  filmography_searchall_readParams: t.Object({ param: t.String() }),
  genreTypeSearchReadParams: t.Object({ genre_description: t.String() }),
  genre_search_readParams: t.Object({ movie_title: t.String() }),
  genre_searchall_readParams: t.Object({ movie_genre_type: t.String() }),
  job_search_readParams: t.Object({ job_title: t.String() }),
  job_searchall_readParams: t.Object({ company_name: t.String() }),
  media_search_readParams: t.Object({ movie_title: t.String() }),
  media_searchall_readParams: t.Object({ user: t.String() }),
  movieCastSearchReadParams: t.Object({ movie_title: t.String() }),
  movieCastSearchallReadParams: t.Object({ param: t.String() }),
  movie_search_readParams: t.Object({ movie_title: t.String() }),
  news_search_readParams: t.Object({ title: t.String() }),
  people_search_readParams: t.Object({ user: t.String() }),
  showtime_searchall_readParams: t.Object({ param: t.String() }),
  watchlist_search_readParams: t.Object({ movie_title: t.String() }),
  watchlist_searchall_readParams: t.Object({ param: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
