import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DisassociateConfigurationItemsFromApplication',
    postXAmzTargetAWSPoseidonServiceV20151101DisassociateConfigurationItemsFromApplicationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
