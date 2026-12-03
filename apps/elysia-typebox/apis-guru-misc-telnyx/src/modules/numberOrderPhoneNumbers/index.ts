import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  NumberOrderPhoneNumberSchema,
  PaginationMetaSchema,
  PhoneNumberRegulatoryRequirementSchema,
  SubNumberOrderRegulatoryRequirementSchema,
  UpdateNumberOrderPhoneNumberRequestSchema,
  UpdateRegulatoryRequirementSchema,
} from '../../components/schemas'
import { NumberOrderPhoneNumbersModel } from './model'

export const numberOrderPhoneNumbers = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    NumberOrderPhoneNumber: NumberOrderPhoneNumberSchema,
    PaginationMeta: PaginationMetaSchema,
    PhoneNumberRegulatoryRequirement: PhoneNumberRegulatoryRequirementSchema,
    SubNumberOrderRegulatoryRequirement: SubNumberOrderRegulatoryRequirementSchema,
    UpdateNumberOrderPhoneNumberRequest: UpdateNumberOrderPhoneNumberRequestSchema,
    UpdateRegulatoryRequirement: UpdateRegulatoryRequirementSchema,
  })
  .get('/number_order_phone_numbers', () => { throw new Error('Not implemented') }, {
    response: {
      200: NumberOrderPhoneNumbersModel.retrieveNumberOrderPhoneNumbersResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Orders'],
      summary: 'Retrieve a list of phone numbers associated to orders',
      description: 'Get a list of phone numbers associated to orders.',
      operationId: 'retrieveNumberOrderPhoneNumbers',
    },
  })
  .get('/number_order_phone_numbers/:number_order_phone_number_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NumberOrderPhoneNumbersModel.retrieveNumberOrderPhoneNumberParams,
    response: {
      200: NumberOrderPhoneNumbersModel.retrieveNumberOrderPhoneNumberResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Orders'],
      summary: 'Retrieve a number order phone number.',
      description: 'Get an existing number order phone number.',
      operationId: 'retrieveNumberOrderPhoneNumber',
    },
  })
  .patch('/number_order_phone_numbers/:number_order_phone_number_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NumberOrderPhoneNumbersModel.updateNumberOrderPhoneNumberParams,
    body: 'UpdateNumberOrderPhoneNumberRequest',
    response: {
      200: NumberOrderPhoneNumbersModel.updateNumberOrderPhoneNumberResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Number Orders'],
      summary: 'Update a number order phone number.',
      description: 'Updates a number order phone number.',
      operationId: 'updateNumberOrderPhoneNumber',
    },
  })
