import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.intersect([
                v.partial(
                  v.object({
                    license_allocations: v.array(
                      v.object({
                        user: UserReferenceSchema,
                        license: v.unknown(),
                        allocated_at: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'Indicates the date and time the License was allocated to the User',
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
                PaginationSchema,
              ]),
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
    v.partial(
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  validator(
    'header',
    v.object({
      accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
      'content-type': v.optional(v.literal('application/json'), 'application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
