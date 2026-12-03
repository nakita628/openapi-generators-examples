import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserReferenceSchema,
  PaginationSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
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

export const licenseAllocationsHandler = new Hono().get(
  '/license_allocations',
  describeRoute({
    tags: ['Licenses'],
    operationId: 'listLicenseAllocations',
    description:
      'List the Licenses allocated to Users within your Account\n\nScoped OAuth requires: `licenses.read`\n',
    summary: 'List License Allocations',
    responses: {
      '200': {
        description: 'License allocations to Users within your Account',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object({
                    license_allocations: Type.Optional(
                      Type.Array(
                        Type.Object({
                          user: UserReferenceSchema,
                          license: Type.Unknown(),
                          allocated_at: Type.String({
                            format: 'date-time',
                            description:
                              'Indicates the date and time the License was allocated to the User',
                          }),
                        }),
                      ),
                    ),
                  }),
                  PaginationSchema,
                ]),
              ),
            ),
            examples: {
              response: {
                summary: 'Response Example',
                value: {
                  license_allocations: [
                    {
                      license: {
                        id: 'PIP248G',
                        name: 'Business (Full User)',
                        description: 'Event Intelligence',
                        valid_roles: [
                          'owner',
                          'admin',
                          'user',
                          'limited_user',
                          'observer',
                          'restricted_access',
                        ],
                        role_group: 'FullUser',
                        summary: 'Business (Full User)',
                        type: 'license',
                        self: null,
                        html_url: null,
                      },
                      user: { id: 'PIP248H', type: 'user_reference' },
                      allocated_at: '2021-06-01T00:00:00-05:00',
                    },
                  ],
                  offset: 0,
                  limit: 1,
                  more: false,
                  total: 2,
                },
              },
            },
          },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
