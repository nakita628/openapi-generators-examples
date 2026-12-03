import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  LicenseWithCountsSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  licenses: Schema.optionalKey(Schema.Array(LicenseWithCountsSchema)),
                }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(
            Effect.succeed('application/vnd.pagerduty+json;version=2'),
          ),
        ),
        'content-type': Schema.Literal('application/json').pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
