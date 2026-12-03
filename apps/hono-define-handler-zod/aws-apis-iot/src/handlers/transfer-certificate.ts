import { Hono } from 'hono'
import { patchTransferCertificateCertificateIdTargetAwsAccountHandler } from '../routes'

export const transferCertificateHandler = new Hono().patch(
  '/transfer-certificate/:certificateId#targetAwsAccount',
  patchTransferCertificateCertificateIdTargetAwsAccountHandler(
    async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
  ),
)
