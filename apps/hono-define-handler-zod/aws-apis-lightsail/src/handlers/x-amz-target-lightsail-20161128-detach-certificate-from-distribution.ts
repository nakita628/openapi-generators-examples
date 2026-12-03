import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128DetachCertificateFromDistributionHandler } from '../routes'

export const xAmzTargetLightsail20161128DetachCertificateFromDistributionHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.DetachCertificateFromDistribution',
  postXAmzTargetLightsail20161128DetachCertificateFromDistributionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
