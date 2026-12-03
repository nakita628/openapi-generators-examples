import { Elysia } from 'elysia'
import { xAmzTargetAwscognitoidentityserviceCreateidentitypool } from './modules/xAmzTargetAwscognitoidentityserviceCreateidentitypool'
import { xAmzTargetAwscognitoidentityserviceDeleteidentities } from './modules/xAmzTargetAwscognitoidentityserviceDeleteidentities'
import { xAmzTargetAwscognitoidentityserviceDeleteidentitypool } from './modules/xAmzTargetAwscognitoidentityserviceDeleteidentitypool'
import { xAmzTargetAwscognitoidentityserviceDescribeidentity } from './modules/xAmzTargetAwscognitoidentityserviceDescribeidentity'
import { xAmzTargetAwscognitoidentityserviceDescribeidentitypool } from './modules/xAmzTargetAwscognitoidentityserviceDescribeidentitypool'
import { xAmzTargetAwscognitoidentityserviceGetcredentialsforidentity } from './modules/xAmzTargetAwscognitoidentityserviceGetcredentialsforidentity'
import { xAmzTargetAwscognitoidentityserviceGetid } from './modules/xAmzTargetAwscognitoidentityserviceGetid'
import { xAmzTargetAwscognitoidentityserviceGetidentitypoolroles } from './modules/xAmzTargetAwscognitoidentityserviceGetidentitypoolroles'
import { xAmzTargetAwscognitoidentityserviceGetopenidtoken } from './modules/xAmzTargetAwscognitoidentityserviceGetopenidtoken'
import { xAmzTargetAwscognitoidentityserviceGetopenidtokenfordeveloperidentity } from './modules/xAmzTargetAwscognitoidentityserviceGetopenidtokenfordeveloperidentity'
import { xAmzTargetAwscognitoidentityserviceGetprincipaltagattributemap } from './modules/xAmzTargetAwscognitoidentityserviceGetprincipaltagattributemap'
import { xAmzTargetAwscognitoidentityserviceListidentities } from './modules/xAmzTargetAwscognitoidentityserviceListidentities'
import { xAmzTargetAwscognitoidentityserviceListidentitypools } from './modules/xAmzTargetAwscognitoidentityserviceListidentitypools'
import { xAmzTargetAwscognitoidentityserviceListtagsforresource } from './modules/xAmzTargetAwscognitoidentityserviceListtagsforresource'
import { xAmzTargetAwscognitoidentityserviceLookupdeveloperidentity } from './modules/xAmzTargetAwscognitoidentityserviceLookupdeveloperidentity'
import { xAmzTargetAwscognitoidentityserviceMergedeveloperidentities } from './modules/xAmzTargetAwscognitoidentityserviceMergedeveloperidentities'
import { xAmzTargetAwscognitoidentityserviceSetidentitypoolroles } from './modules/xAmzTargetAwscognitoidentityserviceSetidentitypoolroles'
import { xAmzTargetAwscognitoidentityserviceSetprincipaltagattributemap } from './modules/xAmzTargetAwscognitoidentityserviceSetprincipaltagattributemap'
import { xAmzTargetAwscognitoidentityserviceTagresource } from './modules/xAmzTargetAwscognitoidentityserviceTagresource'
import { xAmzTargetAwscognitoidentityserviceUnlinkdeveloperidentity } from './modules/xAmzTargetAwscognitoidentityserviceUnlinkdeveloperidentity'
import { xAmzTargetAwscognitoidentityserviceUnlinkidentity } from './modules/xAmzTargetAwscognitoidentityserviceUnlinkidentity'
import { xAmzTargetAwscognitoidentityserviceUntagresource } from './modules/xAmzTargetAwscognitoidentityserviceUntagresource'
import { xAmzTargetAwscognitoidentityserviceUpdateidentitypool } from './modules/xAmzTargetAwscognitoidentityserviceUpdateidentitypool'

export const app = new Elysia()
  .use(xAmzTargetAwscognitoidentityserviceCreateidentitypool)
  .use(xAmzTargetAwscognitoidentityserviceDeleteidentities)
  .use(xAmzTargetAwscognitoidentityserviceDeleteidentitypool)
  .use(xAmzTargetAwscognitoidentityserviceDescribeidentity)
  .use(xAmzTargetAwscognitoidentityserviceDescribeidentitypool)
  .use(xAmzTargetAwscognitoidentityserviceGetcredentialsforidentity)
  .use(xAmzTargetAwscognitoidentityserviceGetid)
  .use(xAmzTargetAwscognitoidentityserviceGetidentitypoolroles)
  .use(xAmzTargetAwscognitoidentityserviceGetopenidtoken)
  .use(xAmzTargetAwscognitoidentityserviceGetopenidtokenfordeveloperidentity)
  .use(xAmzTargetAwscognitoidentityserviceGetprincipaltagattributemap)
  .use(xAmzTargetAwscognitoidentityserviceListidentities)
  .use(xAmzTargetAwscognitoidentityserviceListidentitypools)
  .use(xAmzTargetAwscognitoidentityserviceListtagsforresource)
  .use(xAmzTargetAwscognitoidentityserviceLookupdeveloperidentity)
  .use(xAmzTargetAwscognitoidentityserviceMergedeveloperidentities)
  .use(xAmzTargetAwscognitoidentityserviceSetidentitypoolroles)
  .use(xAmzTargetAwscognitoidentityserviceSetprincipaltagattributemap)
  .use(xAmzTargetAwscognitoidentityserviceTagresource)
  .use(xAmzTargetAwscognitoidentityserviceUnlinkdeveloperidentity)
  .use(xAmzTargetAwscognitoidentityserviceUnlinkidentity)
  .use(xAmzTargetAwscognitoidentityserviceUntagresource)
  .use(xAmzTargetAwscognitoidentityserviceUpdateidentitypool)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
