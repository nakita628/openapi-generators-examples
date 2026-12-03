import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UserReferenceSchema,
  PaginationSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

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
              z.intersection(
                z.object({
                  license_allocations: z
                    .array(
                      z.object({
                        user: UserReferenceSchema,
                        license: z.unknown(),
                        allocated_at: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'Indicates the date and time the License was allocated to the User',
                          }),
                      }),
                    )
                    .exactOptional(),
                }),
                PaginationSchema,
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      accept: z.string().default('application/vnd.pagerduty+json;version=2'),
      'content-type': z.literal('application/json').default('application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
