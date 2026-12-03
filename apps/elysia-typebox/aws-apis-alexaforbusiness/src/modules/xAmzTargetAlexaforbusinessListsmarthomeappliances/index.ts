import { Elysia } from 'elysia'
import {
  ApplianceDescriptionSchema,
  ApplianceFriendlyNameSchema,
  ApplianceManufacturerNameSchema,
  ArnSchema,
  ListSmartHomeAppliancesRequestSchema,
  ListSmartHomeAppliancesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  SmartHomeApplianceSchema,
  SmartHomeApplianceListSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessListsmarthomeappliancesModel } from './model'

export const xAmzTargetAlexaforbusinessListsmarthomeappliances = new Elysia()
  .model({
    ApplianceDescription: ApplianceDescriptionSchema,
    ApplianceFriendlyName: ApplianceFriendlyNameSchema,
    ApplianceManufacturerName: ApplianceManufacturerNameSchema,
    Arn: ArnSchema,
    ListSmartHomeAppliancesRequest: ListSmartHomeAppliancesRequestSchema,
    ListSmartHomeAppliancesResponse: ListSmartHomeAppliancesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    SmartHomeAppliance: SmartHomeApplianceSchema,
    SmartHomeApplianceList: SmartHomeApplianceListSchema,
  })
  .post(
    '/#X-Amz-Target=AlexaForBusiness.ListSmartHomeAppliances',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAlexaforbusinessListsmarthomeappliancesModel.ListSmartHomeAppliancesQuery,
      headers:
        XAmzTargetAlexaforbusinessListsmarthomeappliancesModel.ListSmartHomeAppliancesHeaders,
      body: 'ListSmartHomeAppliancesRequest',
      response: { 200: 'ListSmartHomeAppliancesResponse', 480: 'NotFoundException' },
      detail: {
        tags: [],
        description: 'Lists all of the smart home appliances associated with a room.',
        operationId: 'ListSmartHomeAppliances',
      },
    },
  )
