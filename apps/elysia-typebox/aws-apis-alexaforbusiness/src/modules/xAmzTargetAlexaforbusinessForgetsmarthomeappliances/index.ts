import { Elysia } from 'elysia'
import {
  ArnSchema,
  ForgetSmartHomeAppliancesRequestSchema,
  ForgetSmartHomeAppliancesResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessForgetsmarthomeappliancesModel } from './model'

export const xAmzTargetAlexaforbusinessForgetsmarthomeappliances = new Elysia()
  .model({
    Arn: ArnSchema,
    ForgetSmartHomeAppliancesRequest: ForgetSmartHomeAppliancesRequestSchema,
    ForgetSmartHomeAppliancesResponse: ForgetSmartHomeAppliancesResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessForgetsmarthomeappliancesModel.ForgetSmartHomeAppliancesHeaders,
    body: 'ForgetSmartHomeAppliancesRequest',
    response: { 200: 'ForgetSmartHomeAppliancesResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Forgets smart home appliances associated to a room.',
      operationId: 'ForgetSmartHomeAppliances',
    },
  })
