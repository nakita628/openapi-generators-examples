import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419DisassociateTeamMemberHandler } from '../routes'

export const xAmzTargetCodeStar20170419DisassociateTeamMemberHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.DisassociateTeamMember',
  postXAmzTargetCodeStar20170419DisassociateTeamMemberHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
