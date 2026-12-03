import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { articlesRouter } from './articles'
import { categoriesRouter } from './categories'
import { collectionsRouter } from './collections'
import { fileRouter } from './file'
import { institutionRouter } from './institution'
import { institutionsRouter } from './institutions'
import { itemTypesRouter } from './item-types'
import { licensesRouter } from './licenses'
import { projectsRouter } from './projects'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  articles: articlesRouter,
  categories: categoriesRouter,
  collections: collectionsRouter,
  file: fileRouter,
  institution: institutionRouter,
  institutions: institutionsRouter,
  itemTypes: itemTypesRouter,
  licenses: licensesRouter,
  projects: projectsRouter,
})
