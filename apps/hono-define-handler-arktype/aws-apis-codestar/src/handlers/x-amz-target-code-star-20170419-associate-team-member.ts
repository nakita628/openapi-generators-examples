import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419AssociateTeamMemberHandler } from '../routes'

export const xAmzTargetCodeStar20170419AssociateTeamMemberHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.AssociateTeamMember',
  postXAmzTargetCodeStar20170419AssociateTeamMemberHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
