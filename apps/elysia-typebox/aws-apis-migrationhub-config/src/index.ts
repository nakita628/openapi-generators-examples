import { Elysia } from 'elysia'
import { xAmzTargetAwsmigrationhubmultiaccountserviceCreatehomeregioncontrol } from './modules/xAmzTargetAwsmigrationhubmultiaccountserviceCreatehomeregioncontrol'
import { xAmzTargetAwsmigrationhubmultiaccountserviceDescribehomeregioncontrols } from './modules/xAmzTargetAwsmigrationhubmultiaccountserviceDescribehomeregioncontrols'
import { xAmzTargetAwsmigrationhubmultiaccountserviceGethomeregion } from './modules/xAmzTargetAwsmigrationhubmultiaccountserviceGethomeregion'

export const app = new Elysia()
  .use(xAmzTargetAwsmigrationhubmultiaccountserviceCreatehomeregioncontrol)
  .use(xAmzTargetAwsmigrationhubmultiaccountserviceDescribehomeregioncontrols)
  .use(xAmzTargetAwsmigrationhubmultiaccountserviceGethomeregion)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
