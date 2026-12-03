import { Elysia } from 'elysia'
import { acceptresourceshareinvitation } from './modules/acceptresourceshareinvitation'
import { associateresourceshare } from './modules/associateresourceshare'
import { associateresourcesharepermission } from './modules/associateresourcesharepermission'
import { createpermission } from './modules/createpermission'
import { createpermissionversion } from './modules/createpermissionversion'
import { createresourceshare } from './modules/createresourceshare'
import { deletepermissionPermissionarn } from './modules/deletepermissionPermissionarn'
import { deletepermissionversionPermissionarnPermissionversion } from './modules/deletepermissionversionPermissionarnPermissionversion'
import { deleteresourceshareResourcesharearn } from './modules/deleteresourceshareResourcesharearn'
import { disassociateresourceshare } from './modules/disassociateresourceshare'
import { disassociateresourcesharepermission } from './modules/disassociateresourcesharepermission'
import { enablesharingwithawsorganization } from './modules/enablesharingwithawsorganization'
import { getpermission } from './modules/getpermission'
import { getresourcepolicies } from './modules/getresourcepolicies'
import { getresourceshareassociations } from './modules/getresourceshareassociations'
import { getresourceshareinvitations } from './modules/getresourceshareinvitations'
import { getresourceshares } from './modules/getresourceshares'
import { listpendinginvitationresources } from './modules/listpendinginvitationresources'
import { listpermissionassociations } from './modules/listpermissionassociations'
import { listpermissionversions } from './modules/listpermissionversions'
import { listpermissions } from './modules/listpermissions'
import { listprincipals } from './modules/listprincipals'
import { listreplacepermissionassociationswork } from './modules/listreplacepermissionassociationswork'
import { listresourcesharepermissions } from './modules/listresourcesharepermissions'
import { listresourcetypes } from './modules/listresourcetypes'
import { listresources } from './modules/listresources'
import { promotepermissioncreatedfrompolicy } from './modules/promotepermissioncreatedfrompolicy'
import { promoteresourcesharecreatedfrompolicyResourcesharearn } from './modules/promoteresourcesharecreatedfrompolicyResourcesharearn'
import { rejectresourceshareinvitation } from './modules/rejectresourceshareinvitation'
import { replacepermissionassociations } from './modules/replacepermissionassociations'
import { setdefaultpermissionversion } from './modules/setdefaultpermissionversion'
import { tagresource } from './modules/tagresource'
import { untagresource } from './modules/untagresource'
import { updateresourceshare } from './modules/updateresourceshare'

export const app = new Elysia()
  .use(acceptresourceshareinvitation)
  .use(associateresourceshare)
  .use(associateresourcesharepermission)
  .use(createpermission)
  .use(createpermissionversion)
  .use(createresourceshare)
  .use(deletepermissionPermissionarn)
  .use(deletepermissionversionPermissionarnPermissionversion)
  .use(deleteresourceshareResourcesharearn)
  .use(disassociateresourceshare)
  .use(disassociateresourcesharepermission)
  .use(enablesharingwithawsorganization)
  .use(getpermission)
  .use(getresourcepolicies)
  .use(getresourceshareassociations)
  .use(getresourceshareinvitations)
  .use(getresourceshares)
  .use(listpendinginvitationresources)
  .use(listpermissionassociations)
  .use(listpermissionversions)
  .use(listpermissions)
  .use(listprincipals)
  .use(listreplacepermissionassociationswork)
  .use(listresourcesharepermissions)
  .use(listresourcetypes)
  .use(listresources)
  .use(promotepermissioncreatedfrompolicy)
  .use(promoteresourcesharecreatedfrompolicyResourcesharearn)
  .use(rejectresourceshareinvitation)
  .use(replacepermissionassociations)
  .use(setdefaultpermissionversion)
  .use(tagresource)
  .use(untagresource)
  .use(updateresourceshare)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
