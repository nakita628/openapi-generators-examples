import { Elysia } from 'elysia'
import { federation } from './modules/federation'
import { assignment } from './modules/assignment'
import { logoutXAmzSsoBearerToken } from './modules/logoutXAmzSsoBearerToken'

export const app = new Elysia().use(federation).use(assignment).use(logoutXAmzSsoBearerToken)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
