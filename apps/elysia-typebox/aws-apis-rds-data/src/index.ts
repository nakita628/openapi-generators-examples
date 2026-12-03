import { Elysia } from 'elysia'
import { batchexecute } from './modules/batchexecute'
import { begintransaction } from './modules/begintransaction'
import { committransaction } from './modules/committransaction'
import { executesql } from './modules/executesql'
import { execute } from './modules/execute'
import { rollbacktransaction } from './modules/rollbacktransaction'

export const app = new Elysia()
  .use(batchexecute)
  .use(begintransaction)
  .use(committransaction)
  .use(executesql)
  .use(execute)
  .use(rollbacktransaction)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
