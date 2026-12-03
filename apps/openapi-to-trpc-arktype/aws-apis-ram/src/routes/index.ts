import { initTRPC } from '@trpc/server'
import { acceptresourceshareinvitationRouter } from './acceptresourceshareinvitation'
import { associateresourceshareRouter } from './associateresourceshare'
import { associateresourcesharepermissionRouter } from './associateresourcesharepermission'
import { createpermissionRouter } from './createpermission'
import { createpermissionversionRouter } from './createpermissionversion'
import { createresourceshareRouter } from './createresourceshare'
import { deletepermissionPermissionArnRouter } from './deletepermission-permission-arn'
import { deletepermissionversionPermissionArnPermissionVersionRouter } from './deletepermissionversion-permission-arn-permission-version'
import { deleteresourceshareResourceShareArnRouter } from './deleteresourceshare-resource-share-arn'
import { disassociateresourceshareRouter } from './disassociateresourceshare'
import { disassociateresourcesharepermissionRouter } from './disassociateresourcesharepermission'
import { enablesharingwithawsorganizationRouter } from './enablesharingwithawsorganization'
import { getpermissionRouter } from './getpermission'
import { getresourcepoliciesRouter } from './getresourcepolicies'
import { getresourceshareassociationsRouter } from './getresourceshareassociations'
import { getresourceshareinvitationsRouter } from './getresourceshareinvitations'
import { getresourcesharesRouter } from './getresourceshares'
import { listpendinginvitationresourcesRouter } from './listpendinginvitationresources'
import { listpermissionassociationsRouter } from './listpermissionassociations'
import { listpermissionversionsRouter } from './listpermissionversions'
import { listpermissionsRouter } from './listpermissions'
import { listprincipalsRouter } from './listprincipals'
import { listreplacepermissionassociationsworkRouter } from './listreplacepermissionassociationswork'
import { listresourcesharepermissionsRouter } from './listresourcesharepermissions'
import { listresourcetypesRouter } from './listresourcetypes'
import { listresourcesRouter } from './listresources'
import { promotepermissioncreatedfrompolicyRouter } from './promotepermissioncreatedfrompolicy'
import { promoteresourcesharecreatedfrompolicyResourceShareArnRouter } from './promoteresourcesharecreatedfrompolicy-resource-share-arn'
import { rejectresourceshareinvitationRouter } from './rejectresourceshareinvitation'
import { replacepermissionassociationsRouter } from './replacepermissionassociations'
import { setdefaultpermissionversionRouter } from './setdefaultpermissionversion'
import { tagresourceRouter } from './tagresource'
import { untagresourceRouter } from './untagresource'
import { updateresourceshareRouter } from './updateresourceshare'

const t = initTRPC.create()

export const appRouter = t.router({
  acceptresourceshareinvitation: acceptresourceshareinvitationRouter,
  associateresourceshare: associateresourceshareRouter,
  associateresourcesharepermission: associateresourcesharepermissionRouter,
  createpermission: createpermissionRouter,
  createpermissionversion: createpermissionversionRouter,
  createresourceshare: createresourceshareRouter,
  deletepermissionPermissionArn: deletepermissionPermissionArnRouter,
  deletepermissionversionPermissionArnPermissionVersion:
    deletepermissionversionPermissionArnPermissionVersionRouter,
  deleteresourceshareResourceShareArn: deleteresourceshareResourceShareArnRouter,
  disassociateresourceshare: disassociateresourceshareRouter,
  disassociateresourcesharepermission: disassociateresourcesharepermissionRouter,
  enablesharingwithawsorganization: enablesharingwithawsorganizationRouter,
  getpermission: getpermissionRouter,
  getresourcepolicies: getresourcepoliciesRouter,
  getresourceshareassociations: getresourceshareassociationsRouter,
  getresourceshareinvitations: getresourceshareinvitationsRouter,
  getresourceshares: getresourcesharesRouter,
  listpendinginvitationresources: listpendinginvitationresourcesRouter,
  listpermissionassociations: listpermissionassociationsRouter,
  listpermissionversions: listpermissionversionsRouter,
  listpermissions: listpermissionsRouter,
  listprincipals: listprincipalsRouter,
  listreplacepermissionassociationswork: listreplacepermissionassociationsworkRouter,
  listresourcesharepermissions: listresourcesharepermissionsRouter,
  listresourcetypes: listresourcetypesRouter,
  listresources: listresourcesRouter,
  promotepermissioncreatedfrompolicy: promotepermissioncreatedfrompolicyRouter,
  promoteresourcesharecreatedfrompolicyResourceShareArn:
    promoteresourcesharecreatedfrompolicyResourceShareArnRouter,
  rejectresourceshareinvitation: rejectresourceshareinvitationRouter,
  replacepermissionassociations: replacepermissionassociationsRouter,
  setdefaultpermissionversion: setdefaultpermissionversionRouter,
  tagresource: tagresourceRouter,
  untagresource: untagresourceRouter,
  updateresourceshare: updateresourceshareRouter,
})
