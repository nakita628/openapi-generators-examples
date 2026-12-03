import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  AuthorizationInvalidResponse,
  OrganizationDomainsResponse,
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

export const organizationDomainsHandler = new Hono().get(
  '/organization_domains',
  describeRoute({
    operationId: 'ListAllOrganizationDomains',
    summary: 'List all organization domains',
    description:
      'Retrieves a list of all organization domains within the current instance.\nThis endpoint can be used to list all domains across all organizations\nor filter domains by organization, verification status, enrollment mode, or search query.\n\nThe response includes pagination information and details about each domain\nincluding its verification status, enrollment mode, and associated counts.\n',
    tags: ['Organization Domains'],
    responses: {
      '200': OrganizationDomainsResponse,
      '401': AuthenticationInvalidResponse,
      '403': AuthorizationInvalidResponse,
      '422': UnprocessableEntityResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        organization_id: Type.Optional(Type.String()),
        verified: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        enrollment_mode: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('manual_invitation'),
              Type.Literal('automatic_invitation'),
              Type.Literal('automatic_suggestion'),
              Type.Literal('enterprise_sso'),
              Type.Literal('-manual_invitation'),
              Type.Literal('-automatic_invitation'),
              Type.Literal('-automatic_suggestion'),
              Type.Literal('-enterprise_sso'),
            ]),
          ),
        ),
        query: Type.Optional(Type.String()),
        domains: Type.Optional(Type.Array(Type.String())),
        order_by: Type.Optional(Type.String({ default: '-created_at' })),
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
