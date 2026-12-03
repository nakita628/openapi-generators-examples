import { Hono } from 'hono'
import { postXAmzTargetCodeStar20170419UpdateTeamMemberHandler } from '../routes'

export const xAmzTargetCodeStar20170419UpdateTeamMemberHandler = new Hono().post(
  '/#X-Amz-Target=CodeStar_20170419.UpdateTeamMember',
  postXAmzTargetCodeStar20170419UpdateTeamMemberHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
