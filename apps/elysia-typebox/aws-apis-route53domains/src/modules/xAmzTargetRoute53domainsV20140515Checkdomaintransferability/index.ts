import { Elysia } from 'elysia'
import {
  CheckDomainTransferabilityRequestSchema,
  CheckDomainTransferabilityResponseSchema,
  DomainAuthCodeSchema,
  DomainNameSchema,
  DomainTransferabilitySchema,
  InvalidInputSchema,
  TransferableSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515CheckdomaintransferabilityModel } from './model'

export const xAmzTargetRoute53domainsV20140515Checkdomaintransferability = new Elysia()
  .model({
    CheckDomainTransferabilityRequest: CheckDomainTransferabilityRequestSchema,
    CheckDomainTransferabilityResponse: CheckDomainTransferabilityResponseSchema,
    DomainAuthCode: DomainAuthCodeSchema,
    DomainName: DomainNameSchema,
    DomainTransferability: DomainTransferabilitySchema,
    InvalidInput: InvalidInputSchema,
    Transferable: TransferableSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515CheckdomaintransferabilityModel.CheckDomainTransferabilityHeaders,
      body: 'CheckDomainTransferabilityRequest',
      response: {
        200: 'CheckDomainTransferabilityResponse',
        480: 'InvalidInput',
        481: 'UnsupportedTLD',
      },
      detail: {
        tags: [],
        description: 'Checks whether a domain name can be transferred to Amazon Route 53. ',
        operationId: 'CheckDomainTransferability',
      },
    },
  )
