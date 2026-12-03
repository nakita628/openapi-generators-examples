import { Elysia } from 'elysia'
import {
  AvailablePhoneNumberBlockSchema,
  AvailablePhoneNumbersMetadataSchema,
  CostInformationSchema,
  ErrorSchema,
  ErrorsSchema,
  FeatureSchema,
  RegionInformationSchema,
} from '../../components/schemas'
import { AvailablePhoneNumberBlocksModel } from './model'

export const availablePhoneNumberBlocks = new Elysia()
  .model({
    AvailablePhoneNumberBlock: AvailablePhoneNumberBlockSchema,
    AvailablePhoneNumbersMetadata: AvailablePhoneNumbersMetadataSchema,
    CostInformation: CostInformationSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Feature: FeatureSchema,
    RegionInformation: RegionInformationSchema,
  })
  .get('/available_phone_number_blocks', ({ query }) => { throw new Error('Not implemented') }, {
    query: AvailablePhoneNumberBlocksModel.listAvailablePhoneNumberBlocksQuery,
    response: {
      200: AvailablePhoneNumberBlocksModel.listAvailablePhoneNumberBlocksResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Search'],
      summary: 'List available phone number blocks',
      operationId: 'listAvailablePhoneNumberBlocks',
    },
  })
