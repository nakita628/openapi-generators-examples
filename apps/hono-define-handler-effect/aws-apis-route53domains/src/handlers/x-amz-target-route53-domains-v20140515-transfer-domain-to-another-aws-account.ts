import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.TransferDomainToAnotherAwsAccount',
    postXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
