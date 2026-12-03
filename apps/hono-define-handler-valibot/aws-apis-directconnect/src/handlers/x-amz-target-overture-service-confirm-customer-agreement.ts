import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceConfirmCustomerAgreementHandler } from '../routes'

export const xAmzTargetOvertureServiceConfirmCustomerAgreementHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ConfirmCustomerAgreement',
  postXAmzTargetOvertureServiceConfirmCustomerAgreementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
