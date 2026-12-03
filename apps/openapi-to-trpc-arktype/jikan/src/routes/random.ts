import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnimeSchema,
  CharacterSchema,
  MangaSchema,
  PersonSchema,
  UserProfileSchema,
} from '../components'

const t = initTRPC.create()

export const randomRouter = t.router({
  getRandomAnime: t.procedure.output(type({ 'data?': AnimeSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRandomManga: t.procedure.output(type({ 'data?': MangaSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRandomCharacters: t.procedure.output(type({ 'data?': CharacterSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRandomPeople: t.procedure.output(type({ 'data?': PersonSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRandomUsers: t.procedure.output(type({ 'data?': UserProfileSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
