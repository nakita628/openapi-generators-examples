import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101StopContinuousExportHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport',
  postXAmzTargetAWSPoseidonServiceV20151101StopContinuousExportHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
