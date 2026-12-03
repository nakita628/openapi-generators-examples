import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128AttachCertificateToDistributionHandler } from '../routes'

export const xAmzTargetLightsail20161128AttachCertificateToDistributionHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.AttachCertificateToDistribution',
  postXAmzTargetLightsail20161128AttachCertificateToDistributionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
