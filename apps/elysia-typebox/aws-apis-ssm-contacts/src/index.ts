import { Elysia } from 'elysia'
import { xAmzTargetSsmcontactsAcceptpage } from './modules/xAmzTargetSsmcontactsAcceptpage'
import { xAmzTargetSsmcontactsActivatecontactchannel } from './modules/xAmzTargetSsmcontactsActivatecontactchannel'
import { xAmzTargetSsmcontactsCreatecontact } from './modules/xAmzTargetSsmcontactsCreatecontact'
import { xAmzTargetSsmcontactsCreatecontactchannel } from './modules/xAmzTargetSsmcontactsCreatecontactchannel'
import { xAmzTargetSsmcontactsCreaterotation } from './modules/xAmzTargetSsmcontactsCreaterotation'
import { xAmzTargetSsmcontactsCreaterotationoverride } from './modules/xAmzTargetSsmcontactsCreaterotationoverride'
import { xAmzTargetSsmcontactsDeactivatecontactchannel } from './modules/xAmzTargetSsmcontactsDeactivatecontactchannel'
import { xAmzTargetSsmcontactsDeletecontact } from './modules/xAmzTargetSsmcontactsDeletecontact'
import { xAmzTargetSsmcontactsDeletecontactchannel } from './modules/xAmzTargetSsmcontactsDeletecontactchannel'
import { xAmzTargetSsmcontactsDeleterotation } from './modules/xAmzTargetSsmcontactsDeleterotation'
import { xAmzTargetSsmcontactsDeleterotationoverride } from './modules/xAmzTargetSsmcontactsDeleterotationoverride'
import { xAmzTargetSsmcontactsDescribeengagement } from './modules/xAmzTargetSsmcontactsDescribeengagement'
import { xAmzTargetSsmcontactsDescribepage } from './modules/xAmzTargetSsmcontactsDescribepage'
import { xAmzTargetSsmcontactsGetcontact } from './modules/xAmzTargetSsmcontactsGetcontact'
import { xAmzTargetSsmcontactsGetcontactchannel } from './modules/xAmzTargetSsmcontactsGetcontactchannel'
import { xAmzTargetSsmcontactsGetcontactpolicy } from './modules/xAmzTargetSsmcontactsGetcontactpolicy'
import { xAmzTargetSsmcontactsGetrotation } from './modules/xAmzTargetSsmcontactsGetrotation'
import { xAmzTargetSsmcontactsGetrotationoverride } from './modules/xAmzTargetSsmcontactsGetrotationoverride'
import { xAmzTargetSsmcontactsListcontactchannels } from './modules/xAmzTargetSsmcontactsListcontactchannels'
import { xAmzTargetSsmcontactsListcontacts } from './modules/xAmzTargetSsmcontactsListcontacts'
import { xAmzTargetSsmcontactsListengagements } from './modules/xAmzTargetSsmcontactsListengagements'
import { xAmzTargetSsmcontactsListpagereceipts } from './modules/xAmzTargetSsmcontactsListpagereceipts'
import { xAmzTargetSsmcontactsListpageresolutions } from './modules/xAmzTargetSsmcontactsListpageresolutions'
import { xAmzTargetSsmcontactsListpagesbycontact } from './modules/xAmzTargetSsmcontactsListpagesbycontact'
import { xAmzTargetSsmcontactsListpagesbyengagement } from './modules/xAmzTargetSsmcontactsListpagesbyengagement'
import { xAmzTargetSsmcontactsListpreviewrotationshifts } from './modules/xAmzTargetSsmcontactsListpreviewrotationshifts'
import { xAmzTargetSsmcontactsListrotationoverrides } from './modules/xAmzTargetSsmcontactsListrotationoverrides'
import { xAmzTargetSsmcontactsListrotationshifts } from './modules/xAmzTargetSsmcontactsListrotationshifts'
import { xAmzTargetSsmcontactsListrotations } from './modules/xAmzTargetSsmcontactsListrotations'
import { xAmzTargetSsmcontactsListtagsforresource } from './modules/xAmzTargetSsmcontactsListtagsforresource'
import { xAmzTargetSsmcontactsPutcontactpolicy } from './modules/xAmzTargetSsmcontactsPutcontactpolicy'
import { xAmzTargetSsmcontactsSendactivationcode } from './modules/xAmzTargetSsmcontactsSendactivationcode'
import { xAmzTargetSsmcontactsStartengagement } from './modules/xAmzTargetSsmcontactsStartengagement'
import { xAmzTargetSsmcontactsStopengagement } from './modules/xAmzTargetSsmcontactsStopengagement'
import { xAmzTargetSsmcontactsTagresource } from './modules/xAmzTargetSsmcontactsTagresource'
import { xAmzTargetSsmcontactsUntagresource } from './modules/xAmzTargetSsmcontactsUntagresource'
import { xAmzTargetSsmcontactsUpdatecontact } from './modules/xAmzTargetSsmcontactsUpdatecontact'
import { xAmzTargetSsmcontactsUpdatecontactchannel } from './modules/xAmzTargetSsmcontactsUpdatecontactchannel'
import { xAmzTargetSsmcontactsUpdaterotation } from './modules/xAmzTargetSsmcontactsUpdaterotation'

export const app = new Elysia()
  .use(xAmzTargetSsmcontactsAcceptpage)
  .use(xAmzTargetSsmcontactsActivatecontactchannel)
  .use(xAmzTargetSsmcontactsCreatecontact)
  .use(xAmzTargetSsmcontactsCreatecontactchannel)
  .use(xAmzTargetSsmcontactsCreaterotation)
  .use(xAmzTargetSsmcontactsCreaterotationoverride)
  .use(xAmzTargetSsmcontactsDeactivatecontactchannel)
  .use(xAmzTargetSsmcontactsDeletecontact)
  .use(xAmzTargetSsmcontactsDeletecontactchannel)
  .use(xAmzTargetSsmcontactsDeleterotation)
  .use(xAmzTargetSsmcontactsDeleterotationoverride)
  .use(xAmzTargetSsmcontactsDescribeengagement)
  .use(xAmzTargetSsmcontactsDescribepage)
  .use(xAmzTargetSsmcontactsGetcontact)
  .use(xAmzTargetSsmcontactsGetcontactchannel)
  .use(xAmzTargetSsmcontactsGetcontactpolicy)
  .use(xAmzTargetSsmcontactsGetrotation)
  .use(xAmzTargetSsmcontactsGetrotationoverride)
  .use(xAmzTargetSsmcontactsListcontactchannels)
  .use(xAmzTargetSsmcontactsListcontacts)
  .use(xAmzTargetSsmcontactsListengagements)
  .use(xAmzTargetSsmcontactsListpagereceipts)
  .use(xAmzTargetSsmcontactsListpageresolutions)
  .use(xAmzTargetSsmcontactsListpagesbycontact)
  .use(xAmzTargetSsmcontactsListpagesbyengagement)
  .use(xAmzTargetSsmcontactsListpreviewrotationshifts)
  .use(xAmzTargetSsmcontactsListrotationoverrides)
  .use(xAmzTargetSsmcontactsListrotationshifts)
  .use(xAmzTargetSsmcontactsListrotations)
  .use(xAmzTargetSsmcontactsListtagsforresource)
  .use(xAmzTargetSsmcontactsPutcontactpolicy)
  .use(xAmzTargetSsmcontactsSendactivationcode)
  .use(xAmzTargetSsmcontactsStartengagement)
  .use(xAmzTargetSsmcontactsStopengagement)
  .use(xAmzTargetSsmcontactsTagresource)
  .use(xAmzTargetSsmcontactsUntagresource)
  .use(xAmzTargetSsmcontactsUpdatecontact)
  .use(xAmzTargetSsmcontactsUpdatecontactchannel)
  .use(xAmzTargetSsmcontactsUpdaterotation)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
