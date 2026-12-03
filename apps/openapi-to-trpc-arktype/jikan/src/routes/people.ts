import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PeopleSearchQueryOrderbySchema,
  PeopleSearchSchema,
  PersonAnimeSchema,
  PersonFullSchema,
  PersonMangaSchema,
  PersonPicturesSchema,
  PersonSchema,
  PersonVoiceActingRolesSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeopleIdFull: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': PersonFullSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': PersonSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdAnime: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PersonAnimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdVoices: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PersonVoiceActingRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdManga: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PersonMangaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdPictures: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PersonPicturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeople: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'q?': 'string',
        'order_by?': PeopleSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
      }),
    )
    .output(PeopleSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
