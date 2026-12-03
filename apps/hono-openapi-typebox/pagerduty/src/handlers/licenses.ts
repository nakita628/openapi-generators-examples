import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LicenseWithCountsSchema,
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

export const licensesHandler = new Hono().get(
  '/licenses',
  describeRoute({
    tags: ['Licenses'],
    operationId: 'listLicenses',
    description:
      'List the Licenses associated with your Account\n\nScoped OAuth requires: `licenses.read`\n',
    summary: 'List Licenses',
    responses: {
      '200': {
        description: 'Licenses associated with your Account',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ licenses: Type.Optional(Type.Array(LicenseWithCountsSchema)) }),
              ),
            ),
            examples: {
              response: {
                summary: 'Example Response',
                value: {
                  licenses: [
                    {
                      id: 'PIP248G',
                      name: 'Business (Full User)',
                      description: 'Event Intelligence',
                      current_value: 234,
                      allocations_available: 4766,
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
                    {
                      id: 'PTHH1SQ',
                      name: 'Business (Full User)',
                      description: '',
                      current_value: 0,
                      allocations_available: 4766,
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
                    {
                      id: 'PQ8W0D0',
                      name: 'Business (Stakeholder)',
                      description: '',
                      current_value: 48,
                      allocations_available: 4952,
                      valid_roles: ['read_only_user', 'read_only_limited_user'],
                      role_group: 'Stakeholder',
                      summary: 'Business (Stakeholder)',
                      type: 'license',
                      self: null,
                      html_url: null,
                    },
                  ],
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
