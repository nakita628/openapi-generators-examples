import { Hono } from 'hono'
import { postXAmzTargetSSMContactsListPageResolutionsHandler } from '../routes'

export const xAmzTargetSsmContactsListPageResolutionsHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListPageResolutions',
  postXAmzTargetSSMContactsListPageResolutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
