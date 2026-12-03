import { Elysia } from 'elysia'
import {
  BusinessComplianceInfoSchema,
  BusinessComplianceInfoUpdateRequestSchema,
  BusinessEntityTypeSchema,
  CustomerCareDetailsSchema,
  CustomerCareUpdateDetailsSchema,
  GraphAPIErrorSchema,
  GrievanceOfficerDetailsSchema,
  GrievanceOfficerUpdateDetailsSchema,
} from '../../components/schemas'
import { BusinessComplianceInfoModel } from './model'

export const businessComplianceInfo = new Elysia()
  .model({
    BusinessComplianceInfo: BusinessComplianceInfoSchema,
    BusinessComplianceInfoUpdateRequest: BusinessComplianceInfoUpdateRequestSchema,
    BusinessEntityType: BusinessEntityTypeSchema,
    CustomerCareDetails: CustomerCareDetailsSchema,
    CustomerCareUpdateDetails: CustomerCareUpdateDetailsSchema,
    GraphAPIError: GraphAPIErrorSchema,
    GrievanceOfficerDetails: GrievanceOfficerDetailsSchema,
    GrievanceOfficerUpdateDetails: GrievanceOfficerUpdateDetailsSchema,
  })
  .get('/:Version/:Phone-Number-ID/business_compliance_info', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BusinessComplianceInfoModel.getBusinessComplianceInfoParams,
    query: BusinessComplianceInfoModel.getBusinessComplianceInfoQuery,
    headers: BusinessComplianceInfoModel.getBusinessComplianceInfoHeaders,
    response: {
      200: BusinessComplianceInfoModel.getBusinessComplianceInfoResponse200,
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Business Compliance'],
      summary: 'Get Business Compliance Information',
      description:
        'Retrieve comprehensive business compliance information for a WhatsApp Business Account phone number,\nincluding entity details, registration status, and required contact information for regulatory compliance.\n\n\n**Use Cases:**\n- Retrieve business compliance information for regulatory reporting\n- Verify business entity registration status and contact details\n- Access grievance officer and customer care information\n- Support compliance audits and regulatory verification processes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nCompliance information can be cached for moderate periods, but should be refreshed regularly\nto ensure accuracy for regulatory purposes. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getBusinessComplianceInfo',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Phone-Number-ID/business_compliance_info', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BusinessComplianceInfoModel.updateBusinessComplianceInfoParams,
    headers: BusinessComplianceInfoModel.updateBusinessComplianceInfoHeaders,
    body: 'BusinessComplianceInfoUpdateRequest',
    response: {
      200: BusinessComplianceInfoModel.updateBusinessComplianceInfoResponse200,
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Business Compliance'],
      summary: 'Update Business Compliance Information',
      description:
        'Create or update comprehensive business compliance information for a WhatsApp Business Account phone number,\nincluding entity details, registration status, and required contact information for regulatory compliance.\n\n\n**Use Cases:**\n- Set business compliance information for regulatory reporting\n- Update business entity registration status and details\n- Configure grievance officer and customer care contact information\n- Ensure compliance data accuracy for regulatory purposes\n- Support compliance setup for new business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation Rules:**\n- `entity_name` is required and must be between 2 and 128 characters\n- `entity_type` is required and must be a valid entity type enum value\n- `entity_type_custom` is mandatory when `entity_type` is "Other"\n- `entity_type_custom` cannot be used with non-"Other" entity types\n- `is_registered` can only be used with "Other" or "Partnership" entity types\n- `grievance_officer_details` is required with complete contact information\n- `customer_care_details` is required with contact information\n- Phone numbers must be valid international format with country code\n- Email addresses must be valid format and under 128 characters\n',
      operationId: 'updateBusinessComplianceInfo',
      security: [{ bearerAuth: [] }],
    },
  })
