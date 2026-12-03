import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount',
    postXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
