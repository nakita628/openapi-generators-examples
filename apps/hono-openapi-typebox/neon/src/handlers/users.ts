import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EmptyResponseSchema,
  OrganizationsResponseSchema,
  CurrentUserInfoResponseSchema,
  TransferProjectsToOrganizationRequestSchema,
  LimitsUnsatisfiedResponseSchema,
  ProjectsWithIntegrationResponseSchema,
  GeneralErrorSchema,
  GeneralErrorResponse,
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

export const usersHandler = new Hono()
  .get(
    '/users/me',
    describeRoute({
      summary: 'Get current user details',
      description: 'Retrieves information about the current Neon user account.\n',
      tags: ['Users'],
      operationId: 'getCurrentUserInfo',
      responses: {
        '200': {
          description: 'Returned information about the current user\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CurrentUserInfoResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me/organizations',
    describeRoute({
      summary: 'Get current user organizations list',
      description: "Retrieves information about the current Neon user's organizations\n",
      operationId: 'getCurrentUserOrganizations',
      tags: ['Users', 'Organizations'],
      responses: {
        '200': {
          description: 'Returned information about the current user organizations\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrganizationsResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/projects/transfer',
    describeRoute({
      summary: 'Transfer projects from your personal account to a specified destination account',
      description:
        'Transfers selected projects, identified by their IDs, from your personal account to a specified organization.\n',
      tags: ['Users'],
      operationId: 'transferProjectsFromUserToOrg',
      responses: {
        '200': {
          description: 'Projects successfully transferred from personal account to organization',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmptyResponseSchema)) },
          },
        },
        '406': {
          description:
            'Transfer failed - the organization has too many projects or its plan is incompatible with the source account. Reduce projects or upgrade the organization.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([LimitsUnsatisfiedResponseSchema, GeneralErrorSchema]),
                ),
              ),
            },
          },
        },
        '422': {
          description:
            'One or more of project ids provided is linked by GitHub or Vercel integration. Transferring integration projects is currently not supported',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProjectsWithIntegrationResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TransferProjectsToOrganizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
