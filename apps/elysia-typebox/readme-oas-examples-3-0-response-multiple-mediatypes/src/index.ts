import { Elysia } from 'elysia'
import { multipleTypesMultipleExamples } from './modules/multipleTypesMultipleExamples'
import { multipleTypesSingleExample } from './modules/multipleTypesSingleExample'
import { singleTypeMultipleExamples } from './modules/singleTypeMultipleExamples'
import { singleTypeSingleExample } from './modules/singleTypeSingleExample'

export const app = new Elysia()
  .use(multipleTypesMultipleExamples)
  .use(multipleTypesSingleExample)
  .use(singleTypeMultipleExamples)
  .use(singleTypeSingleExample)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
