import { initTRPC } from '@trpc/server'
import { statusRouter } from './status'
import { settingsRouter } from './settings'
import { authRouter } from './auth'
import { userRouter } from './user'
import { searchRouter } from './search'
import { discoverRouter } from './discover'
import { requestRouter } from './request'
import { movieRouter } from './movie'
import { tvRouter } from './tv'
import { personRouter } from './person'
import { mediaRouter } from './media'
import { collectionRouter } from './collection'
import { serviceRouter } from './service'
import { regionsRouter } from './regions'
import { languagesRouter } from './languages'
import { studioRouter } from './studio'
import { networkRouter } from './network'
import { genresRouter } from './genres'
import { backdropsRouter } from './backdrops'
import { issueRouter } from './issue'
import { issueCommentRouter } from './issue-comment'
import { keywordRouter } from './keyword'
import { watchprovidersRouter } from './watchproviders'

const t = initTRPC.create()

export const appRouter = t.router({
  status: statusRouter,
  settings: settingsRouter,
  auth: authRouter,
  user: userRouter,
  search: searchRouter,
  discover: discoverRouter,
  request: requestRouter,
  movie: movieRouter,
  tv: tvRouter,
  person: personRouter,
  media: mediaRouter,
  collection: collectionRouter,
  service: serviceRouter,
  regions: regionsRouter,
  languages: languagesRouter,
  studio: studioRouter,
  network: networkRouter,
  genres: genresRouter,
  backdrops: backdropsRouter,
  issue: issueRouter,
  issueComment: issueCommentRouter,
  keyword: keywordRouter,
  watchproviders: watchprovidersRouter,
})
