import { initTRPC } from '@trpc/server'
import { atozRouter } from './atoz'
import { categoriesRouter } from './categories'
import { channelsRouter } from './channels'
import { clipsRouter } from './clips'
import { episodesRouter } from './episodes'
import { groupsRouter } from './groups'
import { homeRouter } from './home'
import { programmesRouter } from './programmes'
import { regionsRouter } from './regions'
import { schemaRouter } from './schema'
import { searchRouter } from './search'
import { searchSuggestRouter } from './search-suggest'
import { statusRouter } from './status'
import { userRouter } from './user'

const t = initTRPC.create()

export const appRouter = t.router({
  atoz: atozRouter,
  categories: categoriesRouter,
  channels: channelsRouter,
  clips: clipsRouter,
  episodes: episodesRouter,
  groups: groupsRouter,
  home: homeRouter,
  programmes: programmesRouter,
  regions: regionsRouter,
  schema: schemaRouter,
  search: searchRouter,
  searchSuggest: searchSuggestRouter,
  status: statusRouter,
  user: userRouter,
})
