import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
    postXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
