import { Elysia } from 'elysia'
import { circuits } from './modules/circuits'
import { dcim } from './modules/dcim'
import { extras } from './modules/extras'
import { ipam } from './modules/ipam'
import { secrets } from './modules/secrets'
import { tenancy } from './modules/tenancy'
import { virtualization } from './modules/virtualization'

export const app = new Elysia()
  .use(circuits)
  .use(dcim)
  .use(extras)
  .use(ipam)
  .use(secrets)
  .use(tenancy)
  .use(virtualization)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
