import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListEngagementsHandler } from '../routes'

export const xAmzTargetSsmContactsListEngagementsHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListEngagements',
  postXAmzTargetSSMContactsListEngagementsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
