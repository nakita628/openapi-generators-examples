import { Elysia } from 'elysia'
import {
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  FormattedApiOrgStackRegionSchema,
  GetOrgStackRegions200ResponseSchema,
} from '../../components/schemas'
import { OrgStackRegionsModel } from './model'

export const orgStackRegions = new Elysia()
  .model({
    ErrorConflict: ErrorConflictSchema,
    ErrorForbidden: ErrorForbiddenSchema,
    ErrorInvalidCredentials: ErrorInvalidCredentialsSchema,
    FormattedApiOrgStackRegion: FormattedApiOrgStackRegionSchema,
    GetOrgStackRegions200Response: GetOrgStackRegions200ResponseSchema,
  })
  .get('/org-stack-regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrgStackRegionsModel.getOrgStackRegionsQuery,
    response: {
      200: 'GetOrgStackRegions200Response',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      409: 'ErrorConflict',
    },
    detail: { tags: ['org-stack-regions'], operationId: 'getOrgStackRegions' },
  })
