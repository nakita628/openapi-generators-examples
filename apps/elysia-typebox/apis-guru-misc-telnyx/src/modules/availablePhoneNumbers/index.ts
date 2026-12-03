import { Elysia } from 'elysia'
import {
  AvailablePhoneNumberSchema,
  AvailablePhoneNumbersMetadataSchema,
  CostInformationSchema,
  ErrorSchema,
  ErrorsSchema,
  FeatureSchema,
  RegionInformationSchema,
} from '../../components/schemas'
import { AvailablePhoneNumbersModel } from './model'

export const availablePhoneNumbers = new Elysia()
  .model({
    AvailablePhoneNumber: AvailablePhoneNumberSchema,
    AvailablePhoneNumbersMetadata: AvailablePhoneNumbersMetadataSchema,
    CostInformation: CostInformationSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Feature: FeatureSchema,
    RegionInformation: RegionInformationSchema,
  })
  .get('/available_phone_numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AvailablePhoneNumbersModel.listAvailablePhoneNumbersQuery,
    response: {
      200: AvailablePhoneNumbersModel.listAvailablePhoneNumbersResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Search'],
      summary: 'List available phone numbers',
      operationId: 'listAvailablePhoneNumbers',
    },
  })
