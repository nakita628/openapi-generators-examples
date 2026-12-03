import { initTRPC } from '@trpc/server'
import { multipleTypesMultipleExamplesRouter } from './multiple-types-multiple-examples'
import { multipleTypesSingleExampleRouter } from './multiple-types-single-example'
import { singleTypeMultipleExamplesRouter } from './single-type-multiple-examples'
import { singleTypeSingleExampleRouter } from './single-type-single-example'

const t = initTRPC.create()

export const appRouter = t.router({
  multipleTypesMultipleExamples: multipleTypesMultipleExamplesRouter,
  multipleTypesSingleExample: multipleTypesSingleExampleRouter,
  singleTypeMultipleExamples: singleTypeMultipleExamplesRouter,
  singleTypeSingleExample: singleTypeSingleExampleRouter,
})
