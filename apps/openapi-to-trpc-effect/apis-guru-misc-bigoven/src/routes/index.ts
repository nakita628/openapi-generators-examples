import { initTRPC } from '@trpc/server'
import { collectionRouter } from './collection'
import { collectionsRouter } from './collections'
import { grocerylistRouter } from './grocerylist'
import { imageRouter } from './image'
import { meRouter } from './me'
import { recipeRouter } from './recipe'
import { recipesRouter } from './recipes'

const t = initTRPC.create()

export const appRouter = t.router({
  collection: collectionRouter,
  collections: collectionsRouter,
  grocerylist: grocerylistRouter,
  image: imageRouter,
  me: meRouter,
  recipe: recipeRouter,
  recipes: recipesRouter,
})
