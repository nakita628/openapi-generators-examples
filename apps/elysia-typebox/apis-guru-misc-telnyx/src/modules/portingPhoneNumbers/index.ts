import { Elysia, t } from 'elysia'
import {
  PaginationMetaSchema,
  PhoneNumberSchema,
  PhoneNumberRegulatoryRequirementSchema,
  SubNumberOrderRegulatoryRequirementSchema,
} from '../../components/schemas'
import { PortingPhoneNumbersModel } from './model'

export const portingPhoneNumbers = new Elysia()
  .model({
    PaginationMeta: PaginationMetaSchema,
    PhoneNumber: PhoneNumberSchema,
    PhoneNumberRegulatoryRequirement: PhoneNumberRegulatoryRequirementSchema,
    SubNumberOrderRegulatoryRequirement: SubNumberOrderRegulatoryRequirementSchema,
  })
  .get('/porting_phone_numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: PortingPhoneNumbersModel.getPorting_phone_numbersQuery,
    response: {
      200: PortingPhoneNumbersModel.getPorting_phone_numbersResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Porting Order'],
      summary: 'List all porting phone numbers',
      description: 'Returns a list of your porting phone numbers.',
      operationId: 'getPorting_phone_numbers',
    },
  })
