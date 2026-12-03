import { initTRPC } from '@trpc/server'
import { creatorRolesRouter } from './creator-roles'
import { creatorsRouter } from './creators'
import { developersRouter } from './developers'
import { gamesRouter } from './games'
import { genresRouter } from './genres'
import { platformsRouter } from './platforms'
import { publishersRouter } from './publishers'
import { storesRouter } from './stores'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  creatorRoles: creatorRolesRouter,
  creators: creatorsRouter,
  developers: developersRouter,
  games: gamesRouter,
  genres: genresRouter,
  platforms: platformsRouter,
  publishers: publishersRouter,
  stores: storesRouter,
  tags: tagsRouter,
})
