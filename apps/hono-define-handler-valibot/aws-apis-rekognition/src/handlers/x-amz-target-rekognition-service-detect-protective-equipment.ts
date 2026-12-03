import { Hono } from 'hono'
import { postXAmzTargetRekognitionServiceDetectProtectiveEquipmentHandler } from '../routes'

export const xAmzTargetRekognitionServiceDetectProtectiveEquipmentHandler = new Hono().post(
  '/#X-Amz-Target=RekognitionService.DetectProtectiveEquipment',
  postXAmzTargetRekognitionServiceDetectProtectiveEquipmentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
