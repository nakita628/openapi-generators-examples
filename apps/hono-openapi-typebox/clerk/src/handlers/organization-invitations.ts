import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClerkErrorsResponse,
  ResourceNotFoundResponse,
  OrganizationInvitationsWithPublicOrganizationDataResponse,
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

export const organizationInvitationsHandler = new Hono().get(
  '/organization_invitations',
  describeRoute({
    operationId: 'ListInstanceOrganizationInvitations',
    summary: 'Get a list of organization invitations for the current instance',
    description:
      "This request returns the list of organization invitations for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nYou can filter them by providing the 'status' query parameter, that accepts multiple values.\nYou can change the order by providing the 'order' query parameter, that accepts multiple values.\nYou can filter by the invited user email address providing the `query` query parameter.\nThe organization invitations are ordered by descending creation date by default.",
    tags: ['Organization Invitations'],
    responses: {
      '200': OrganizationInvitationsWithPublicOrganizationDataResponse,
      '400': ClerkErrorsResponse,
      '404': ResourceNotFoundResponse,
      '422': ClerkErrorsResponse,
      '500': ClerkErrorsResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        order_by: Type.Optional(Type.String({ default: '-created_at' })),
        status: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('accepted'),
            Type.Literal('revoked'),
            Type.Literal('expired'),
          ]),
        ),
        query: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
