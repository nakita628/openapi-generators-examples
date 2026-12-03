import { Elysia } from 'elysia'
import { associatedomain } from './modules/associatedomain'
import { associatewebsiteauthorizationprovider } from './modules/associatewebsiteauthorizationprovider'
import { associatewebsitecertificateauthority } from './modules/associatewebsitecertificateauthority'
import { createfleet } from './modules/createfleet'
import { deletefleet } from './modules/deletefleet'
import { describeauditstreamconfiguration } from './modules/describeauditstreamconfiguration'
import { describecompanynetworkconfiguration } from './modules/describecompanynetworkconfiguration'
import { describedevice } from './modules/describedevice'
import { describedevicepolicyconfiguration } from './modules/describedevicepolicyconfiguration'
import { describedomain } from './modules/describedomain'
import { describefleetmetadata } from './modules/describefleetmetadata'
import { describeidentityproviderconfiguration } from './modules/describeidentityproviderconfiguration'
import { describewebsitecertificateauthority } from './modules/describewebsitecertificateauthority'
import { disassociatedomain } from './modules/disassociatedomain'
import { disassociatewebsiteauthorizationprovider } from './modules/disassociatewebsiteauthorizationprovider'
import { disassociatewebsitecertificateauthority } from './modules/disassociatewebsitecertificateauthority'
import { listdevices } from './modules/listdevices'
import { listdomains } from './modules/listdomains'
import { listfleets } from './modules/listfleets'
import { tags } from './modules/tags'
import { listwebsiteauthorizationproviders } from './modules/listwebsiteauthorizationproviders'
import { listwebsitecertificateauthorities } from './modules/listwebsitecertificateauthorities'
import { restoredomainaccess } from './modules/restoredomainaccess'
import { revokedomainaccess } from './modules/revokedomainaccess'
import { signoutuser } from './modules/signoutuser'
import { updateauditstreamconfiguration } from './modules/updateauditstreamconfiguration'
import { updatecompanynetworkconfiguration } from './modules/updatecompanynetworkconfiguration'
import { updatedevicepolicyconfiguration } from './modules/updatedevicepolicyconfiguration'
import { updatedomainmetadata } from './modules/updatedomainmetadata'
import { updatefleetmetadata } from './modules/updatefleetmetadata'
import { updateidentityproviderconfiguration } from './modules/updateidentityproviderconfiguration'

export const app = new Elysia()
  .use(associatedomain)
  .use(associatewebsiteauthorizationprovider)
  .use(associatewebsitecertificateauthority)
  .use(createfleet)
  .use(deletefleet)
  .use(describeauditstreamconfiguration)
  .use(describecompanynetworkconfiguration)
  .use(describedevice)
  .use(describedevicepolicyconfiguration)
  .use(describedomain)
  .use(describefleetmetadata)
  .use(describeidentityproviderconfiguration)
  .use(describewebsitecertificateauthority)
  .use(disassociatedomain)
  .use(disassociatewebsiteauthorizationprovider)
  .use(disassociatewebsitecertificateauthority)
  .use(listdevices)
  .use(listdomains)
  .use(listfleets)
  .use(tags)
  .use(listwebsiteauthorizationproviders)
  .use(listwebsitecertificateauthorities)
  .use(restoredomainaccess)
  .use(revokedomainaccess)
  .use(signoutuser)
  .use(updateauditstreamconfiguration)
  .use(updatecompanynetworkconfiguration)
  .use(updatedevicepolicyconfiguration)
  .use(updatedomainmetadata)
  .use(updatefleetmetadata)
  .use(updateidentityproviderconfiguration)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
