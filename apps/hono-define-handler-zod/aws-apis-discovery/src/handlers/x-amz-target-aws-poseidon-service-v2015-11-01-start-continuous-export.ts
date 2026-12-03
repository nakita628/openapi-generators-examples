import { Hono } from 'hono'
import { postXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportHandler } from '../routes'

export const xAmzTargetAwsPoseidonServiceV20151101StartContinuousExportHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport',
  postXAmzTargetAWSPoseidonServiceV20151101StartContinuousExportHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
