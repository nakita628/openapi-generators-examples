import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClaimResponseSchema,
  PatchClaimsRequestSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
} from '../components'

export const orgHandler = new Hono()
  .get(
    '/org/:orgID/oidc-custom-claims',
    describeRoute({
      tags: ['OIDC Token Management'],
      summary: 'Get org-level claims',
      description: 'Fetches org-level custom claims of OIDC identity tokens',
      operationId: 'GetOrgClaims',
      responses: {
        '200': {
          description: 'Claims successfully fetched.',
          content: { 'application/json': { schema: resolver(ClaimResponseSchema) } },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ orgID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgID/oidc-custom-claims',
    describeRoute({
      tags: ['OIDC Token Management'],
      summary: 'Delete org-level claims',
      description: 'Deletes org-level custom claims of OIDC identity tokens',
      operationId: 'DeleteOrgClaims',
      responses: {
        '200': {
          description: 'Claims successfully deleted.',
          content: { 'application/json': { schema: resolver(ClaimResponseSchema) } },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ orgID: 'string.uuid' })),
    validator('query', type({ claims: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/:orgID/oidc-custom-claims',
    describeRoute({
      tags: ['OIDC Token Management'],
      summary: 'Patch org-level claims',
      description: 'Creates/Updates org-level custom claims of OIDC identity tokens',
      operationId: 'PatchOrgClaims',
      responses: {
        '200': {
          description: 'Claims successfully patched.',
          content: { 'application/json': { schema: resolver(ClaimResponseSchema) } },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ orgID: 'string.uuid' })),
    validator('json', PatchClaimsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    describeRoute({
      tags: ['OIDC Token Management'],
      summary: 'Get project-level claims',
      description: 'Fetches project-level custom claims of OIDC identity tokens',
      operationId: 'GetProjectClaims',
      responses: {
        '200': {
          description: 'Claims successfully fetched.',
          content: { 'application/json': { schema: resolver(ClaimResponseSchema) } },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ orgID: 'string.uuid', projectID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    describeRoute({
      tags: ['OIDC Token Management'],
      summary: 'Delete project-level claims',
      description: 'Deletes project-level custom claims of OIDC identity tokens',
      operationId: 'DeleteProjectClaims',
      responses: {
        '200': {
          description: 'Claims successfully deleted.',
          content: { 'application/json': { schema: resolver(ClaimResponseSchema) } },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ orgID: 'string.uuid', projectID: 'string.uuid' })),
    validator('query', type({ claims: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    describeRoute({
      tags: ['OIDC Token Management'],
      summary: 'Patch project-level claims',
      description: 'Creates/Updates project-level custom claims of OIDC identity tokens',
      operationId: 'PatchProjectClaims',
      responses: {
        '200': {
          description: 'Claims successfully patched.',
          content: { 'application/json': { schema: resolver(ClaimResponseSchema) } },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', type({ orgID: 'string.uuid', projectID: 'string.uuid' })),
    validator('json', PatchClaimsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
