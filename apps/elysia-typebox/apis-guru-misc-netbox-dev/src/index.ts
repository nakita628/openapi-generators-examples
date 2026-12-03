import { Elysia } from 'elysia'
import { circuits } from './modules/circuits'
import { dcim } from './modules/dcim'
import { extras } from './modules/extras'
import { ipam } from './modules/ipam'
import { status } from './modules/status'
import { tenancy } from './modules/tenancy'
import { users } from './modules/users'
import { virtualization } from './modules/virtualization'
import { wireless } from './modules/wireless'

export const app = new Elysia()
  .use(circuits)
  .use(dcim)
  .use(extras)
  .use(ipam)
  .use(status)
  .use(tenancy)
  .use(users)
  .use(virtualization)
  .use(wireless)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
