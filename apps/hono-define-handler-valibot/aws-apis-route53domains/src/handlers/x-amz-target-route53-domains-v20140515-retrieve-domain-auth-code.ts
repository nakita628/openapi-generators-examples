import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.RetrieveDomainAuthCode',
  postXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
