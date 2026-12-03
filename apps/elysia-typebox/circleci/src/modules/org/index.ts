import { Elysia } from 'elysia'
import {
  ClaimResponseSchema,
  JSONDurationSchema,
  PatchClaimsRequestSchema,
} from '../../components/schemas'
import { OrgModel } from './model'

export const org = new Elysia()
  .model({
    ClaimResponse: ClaimResponseSchema,
    JSONDuration: JSONDurationSchema,
    PatchClaimsRequest: PatchClaimsRequestSchema,
  })
  .get('/org/:orgID/oidc-custom-claims', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.GetOrgClaimsParams,
    response: {
      200: 'ClaimResponse',
      400: OrgModel.GetOrgClaimsResponse400,
      403: OrgModel.GetOrgClaimsResponse403,
      500: OrgModel.GetOrgClaimsResponse500,
    },
    detail: {
      tags: ['OIDC Token Management'],
      summary: 'Get org-level claims',
      description: 'Fetches org-level custom claims of OIDC identity tokens',
      operationId: 'GetOrgClaims',
    },
  })
  .delete('/org/:orgID/oidc-custom-claims', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgModel.DeleteOrgClaimsParams,
    query: OrgModel.DeleteOrgClaimsQuery,
    response: {
      200: 'ClaimResponse',
      400: OrgModel.DeleteOrgClaimsResponse400,
      403: OrgModel.DeleteOrgClaimsResponse403,
      500: OrgModel.DeleteOrgClaimsResponse500,
    },
    detail: {
      tags: ['OIDC Token Management'],
      summary: 'Delete org-level claims',
      description: 'Deletes org-level custom claims of OIDC identity tokens',
      operationId: 'DeleteOrgClaims',
    },
  })
  .patch('/org/:orgID/oidc-custom-claims', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.PatchOrgClaimsParams,
    body: 'PatchClaimsRequest',
    response: {
      200: 'ClaimResponse',
      400: OrgModel.PatchOrgClaimsResponse400,
      403: OrgModel.PatchOrgClaimsResponse403,
      500: OrgModel.PatchOrgClaimsResponse500,
    },
    detail: {
      tags: ['OIDC Token Management'],
      summary: 'Patch org-level claims',
      description: 'Creates/Updates org-level custom claims of OIDC identity tokens',
      operationId: 'PatchOrgClaims',
    },
  })
  .get('/org/:orgID/project/:projectID/oidc-custom-claims', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgModel.GetProjectClaimsParams,
    response: {
      200: 'ClaimResponse',
      400: OrgModel.GetProjectClaimsResponse400,
      403: OrgModel.GetProjectClaimsResponse403,
      500: OrgModel.GetProjectClaimsResponse500,
    },
    detail: {
      tags: ['OIDC Token Management'],
      summary: 'Get project-level claims',
      description: 'Fetches project-level custom claims of OIDC identity tokens',
      operationId: 'GetProjectClaims',
    },
  })
  .delete('/org/:orgID/project/:projectID/oidc-custom-claims', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgModel.DeleteProjectClaimsParams,
    query: OrgModel.DeleteProjectClaimsQuery,
    response: {
      200: 'ClaimResponse',
      400: OrgModel.DeleteProjectClaimsResponse400,
      403: OrgModel.DeleteProjectClaimsResponse403,
      500: OrgModel.DeleteProjectClaimsResponse500,
    },
    detail: {
      tags: ['OIDC Token Management'],
      summary: 'Delete project-level claims',
      description: 'Deletes project-level custom claims of OIDC identity tokens',
      operationId: 'DeleteProjectClaims',
    },
  })
  .patch('/org/:orgID/project/:projectID/oidc-custom-claims', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgModel.PatchProjectClaimsParams,
    body: 'PatchClaimsRequest',
    response: {
      200: 'ClaimResponse',
      400: OrgModel.PatchProjectClaimsResponse400,
      403: OrgModel.PatchProjectClaimsResponse403,
      500: OrgModel.PatchProjectClaimsResponse500,
    },
    detail: {
      tags: ['OIDC Token Management'],
      summary: 'Patch project-level claims',
      description: 'Creates/Updates project-level custom claims of OIDC identity tokens',
      operationId: 'PatchProjectClaims',
    },
  })
