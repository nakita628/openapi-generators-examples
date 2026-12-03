import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClaimResponseSchema,
  PatchClaimsRequestSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClaimResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClaimResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String({ format: 'uuid' }) }))),
    validator('query', toStandardSchemaV1(Type.Object({ claims: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClaimResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ orgID: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchClaimsRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClaimResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orgID: Type.String({ format: 'uuid' }),
          projectID: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClaimResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orgID: Type.String({ format: 'uuid' }),
          projectID: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ claims: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClaimResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          orgID: Type.String({ format: 'uuid' }),
          projectID: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchClaimsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
