import { Elysia } from 'elysia'
import { parameterexamples } from './modules/parameterexamples'
import { requestbody } from './modules/requestbody'
import { requestbodyPrimitiveExample } from './modules/requestbodyPrimitiveExample'
import { requestbodyMultiMediaTypes } from './modules/requestbodyMultiMediaTypes'
import { requestbodyFormDataExample } from './modules/requestbodyFormDataExample'

export const app = new Elysia()
  .use(parameterexamples)
  .use(requestbody)
  .use(requestbodyPrimitiveExample)
  .use(requestbodyMultiMediaTypes)
  .use(requestbodyFormDataExample)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
