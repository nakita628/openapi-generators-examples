import { Hono } from 'hono'
import { postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountHandler } from '../routes'

export const xAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
    postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
