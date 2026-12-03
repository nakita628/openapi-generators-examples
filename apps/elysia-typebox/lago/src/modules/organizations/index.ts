import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  CountryOrNullSchema,
  CurrencySchema,
  OrganizationSchema,
  OrganizationBillingConfigurationSchema,
  OrganizationObjectSchema,
  OrganizationUpdateInputSchema,
  PaymentTermObjectSchema,
  TaxObjectSchema,
  TimezoneSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    CountryOrNull: CountryOrNullSchema,
    Currency: CurrencySchema,
    Organization: OrganizationSchema,
    OrganizationBillingConfiguration: OrganizationBillingConfigurationSchema,
    OrganizationObject: OrganizationObjectSchema,
    OrganizationUpdateInput: OrganizationUpdateInputSchema,
    PaymentTermObject: PaymentTermObjectSchema,
    TaxObject: TaxObjectSchema,
    Timezone: TimezoneSchema,
  })
  .get('/organizations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Organization', 401: 'ApiErrorUnauthorized', 403: 'ApiErrorForbidden' },
    detail: {
      tags: ['organizations'],
      summary: 'Retrieve your organization',
      description: "This endpoint retrieves your own organization's settings.",
      operationId: 'findOrganization',
    },
  })
  .put('/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationUpdateInput',
    response: {
      200: 'Organization',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['organizations'],
      summary: 'Update your organization',
      description:
        "This endpoint is used to update your own organization's settings. The same payload is also applied to the default billing entity of your organization.",
      operationId: 'updateOrganization',
    },
  })
