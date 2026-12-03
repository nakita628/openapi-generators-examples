import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListDelegatedAdministratorsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators',
    postXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
