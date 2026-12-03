import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesHandler } from '../routes'

export const xAmzTargetAlexaForBusinessForgetSmartHomeAppliancesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances',
  postXAmzTargetAlexaForBusinessForgetSmartHomeAppliancesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
