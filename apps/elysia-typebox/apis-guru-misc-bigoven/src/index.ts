import { Elysia } from 'elysia'
import { collection } from './modules/collection'
import { collections } from './modules/collections'
import { grocerylist } from './modules/grocerylist'
import { image } from './modules/image'
import { me } from './modules/me'
import { recipe } from './modules/recipe'
import { recipes } from './modules/recipes'

export const app = new Elysia()
  .use(collection)
  .use(collections)
  .use(grocerylist)
  .use(image)
  .use(me)
  .use(recipe)
  .use(recipes)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
