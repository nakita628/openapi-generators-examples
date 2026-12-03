import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419ListTeamMembersHandler } from '../routes'

export const xAmzTargetCodeStar20170419ListTeamMembersHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.ListTeamMembers',
  postXAmzTargetCodeStar20170419ListTeamMembersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
