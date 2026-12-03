import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101BatchDeleteImportDataHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData',
  postXAmzTargetAWSPoseidonServiceV20151101BatchDeleteImportDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
