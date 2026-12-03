import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { categoriesRouter } from './categories'
import { channelsRouter } from './channels'
import { contentratingsRouter } from './contentratings'
import { creativecommonsRouter } from './creativecommons'
import { groupsRouter } from './groups'
import { languagesRouter } from './languages'
import { meRouter } from './me'
import { oauthRouter } from './oauth'
import { ondemandRouter } from './ondemand'
import { tagsRouter } from './tags'
import { tokensRouter } from './tokens'
import { tutorialRouter } from './tutorial'
import { usersRouter } from './users'
import { videosRouter } from './videos'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  categories: categoriesRouter,
  channels: channelsRouter,
  contentratings: contentratingsRouter,
  creativecommons: creativecommonsRouter,
  groups: groupsRouter,
  languages: languagesRouter,
  me: meRouter,
  oauth: oauthRouter,
  ondemand: ondemandRouter,
  tags: tagsRouter,
  tokens: tokensRouter,
  tutorial: tutorialRouter,
  users: usersRouter,
  videos: videosRouter,
})
