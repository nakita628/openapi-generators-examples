import { Elysia } from 'elysia'
import { authorize } from './modules/authorize'
import { authorizetoken } from './modules/authorizetoken'
import { auth } from './modules/auth'
import { item } from './modules/item'
import { folder } from './modules/folder'
import { user } from './modules/user'
import { misc } from './modules/misc'
import { webauthn } from './modules/webauthn'
import { offlinevault } from './modules/offlinevault'
import { securesend } from './modules/securesend'
import { openapiJson } from './modules/openapiJson'
import { devicepairing } from './modules/devicepairing'

export const app = new Elysia()
  .use(authorize)
  .use(authorizetoken)
  .use(auth)
  .use(item)
  .use(folder)
  .use(user)
  .use(misc)
  .use(webauthn)
  .use(offlinevault)
  .use(securesend)
  .use(openapiJson)
  .use(devicepairing)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
