import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CharacterAnimeSchema,
  CharacterFullSchema,
  CharacterMangaSchema,
  CharacterPicturesSchema,
  CharacterSchema,
  CharacterVoiceActorsSchema,
  CharactersSearchQueryOrderbySchema,
  CharactersSearchSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const charactersRouter = t.router({
  getCharactersIdFull: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': CharacterFullSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharactersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': CharacterSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharactersIdAnime: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CharacterAnimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharactersIdManga: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CharacterMangaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharactersIdVoices: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CharacterVoiceActorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharactersIdPictures: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(CharacterPicturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharacters: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'q?': 'string',
        'order_by?': CharactersSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
      }),
    )
    .output(CharactersSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
