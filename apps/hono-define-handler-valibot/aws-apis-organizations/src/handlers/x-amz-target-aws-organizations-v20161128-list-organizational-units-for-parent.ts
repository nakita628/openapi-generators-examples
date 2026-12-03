import { Hono } from 'hono'
import { postXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentHandler } from '../routes'

export const xAmzTargetAwsOrganizationsV20161128ListOrganizationalUnitsForParentHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent',
    postXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
