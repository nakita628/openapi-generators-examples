import { initTRPC } from '@trpc/server'
import { parameterExamplesRouter } from './parameter-examples'
import { requestBodyRouter } from './request-body'
import { requestBodyPrimitiveExampleRouter } from './request-body-primitive-example'
import { requestBodyMultiMediaTypesRouter } from './request-body-multi-media-types'
import { requestBodyFormDataExampleRouter } from './request-body-form-data-example'

const t = initTRPC.create()

export const appRouter = t.router({
  parameterExamples: parameterExamplesRouter,
  requestBody: requestBodyRouter,
  requestBodyPrimitiveExample: requestBodyPrimitiveExampleRouter,
  requestBodyMultiMediaTypes: requestBodyMultiMediaTypesRouter,
  requestBodyFormDataExample: requestBodyFormDataExampleRouter,
})
