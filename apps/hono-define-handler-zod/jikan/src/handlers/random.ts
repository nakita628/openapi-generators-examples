import { Hono } from 'hono'
import {
  getRandomAnimeHandler,
  getRandomMangaHandler,
  getRandomCharactersHandler,
  getRandomPeopleHandler,
  getRandomUsersHandler,
} from '../routes'

export const randomHandler = new Hono()
  .get(
    '/random/anime',
    getRandomAnimeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/random/manga',
    getRandomMangaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/random/characters',
    getRandomCharactersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/random/people',
    getRandomPeopleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/random/users',
    getRandomUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
