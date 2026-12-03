import { Hono } from 'hono'
import { postXAmzTargetStorageGateway20130630CreateTapeWithBarcodeHandler } from '../routes'

export const xAmzTargetStorageGateway20130630CreateTapeWithBarcodeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode',
  postXAmzTargetStorageGateway20130630CreateTapeWithBarcodeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
