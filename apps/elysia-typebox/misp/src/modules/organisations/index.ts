import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  NotFoundApiErrorSchema,
  OrganisationSchema,
  OrganisationIdSchema,
  OrganisationListSchema,
  OrganisationListItemSchema,
  OrganisationNameSchema,
  OrganisationNoIdSchema,
  OrganisationTypeSchema,
  UnauthorizedApiErrorSchema,
  UserIdSchema,
} from '../../components/schemas'
import { OrganisationsModel } from './model'

export const organisations = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    Organisation: OrganisationSchema,
    OrganisationId: OrganisationIdSchema,
    OrganisationList: OrganisationListSchema,
    OrganisationListItem: OrganisationListItemSchema,
    OrganisationName: OrganisationNameSchema,
    OrganisationNoId: OrganisationNoIdSchema,
    OrganisationType: OrganisationTypeSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
    UserId: UserIdSchema,
  })
  .get('/organisations', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'OrganisationList',
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Organisations'],
      summary: 'Get organisations',
      operationId: 'getOrganisations',
    },
  })
  .get('/organisations/view/:organisationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganisationsModel.getOrganisationByIdParams,
    response: {
      200: 'Organisation',
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Organisations'],
      summary: 'Get organisation by ID',
      operationId: 'getOrganisationById',
    },
  })
