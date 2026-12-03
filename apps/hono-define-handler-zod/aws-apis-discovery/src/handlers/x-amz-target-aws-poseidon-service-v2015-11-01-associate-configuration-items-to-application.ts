import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101AssociateConfigurationItemsToApplicationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.AssociateConfigurationItemsToApplication',
    postXAmzTargetAWSPoseidonServiceV20151101AssociateConfigurationItemsToApplicationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
