import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CapacityListSchema,
  DeviceListSchema,
  ErrorSchema,
  EventListSchema,
  FacilityListSchema,
  FirmwareSetListResponseSchema,
  InterconnectionSchema,
  InterconnectionListSchema,
  InvitationSchema,
  InvitationInputSchema,
  InvitationListSchema,
  InvoiceListSchema,
  OperatingSystemListSchema,
  OrganizationSchema,
  OrganizationInputSchema,
  OrganizationListSchema,
  PaymentMethodSchema,
  PaymentMethodCreateInputSchema,
  PaymentMethodListSchema,
  PlanListSchema,
  ProjectSchema,
  ProjectCreateInputSchema,
  ProjectListSchema,
  TransferRequestListSchema,
  FindOrganizationsPersonalParameterSchema,
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  CreateOrganizationInterconnectionRequestSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    describeRoute({
      description: 'Returns a list of organizations that are accessible to the current user.',
      operationId: 'findOrganizations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
      },
      summary: 'Retrieve all organizations',
      tags: ['Organizations'],
    }),
    validator(
      'query',
      type({
        'personal?': FindOrganizationsPersonalParameterSchema,
        'without_projects?': FindOrganizationsPersonalParameterSchema,
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    describeRoute({
      description: 'Creates an organization.',
      operationId: 'createOrganization',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create an organization',
      tags: ['Organizations'],
    }),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', OrganizationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id',
    describeRoute({
      description: "Returns a single organization's details, if the user is authorized to view it.",
      operationId: 'findOrganizationById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: "Retrieve an organization's details",
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id',
    describeRoute({
      description: 'Updates the organization.',
      operationId: 'updateOrganization',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Update the organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', OrganizationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id',
    describeRoute({
      description: 'Deletes the organization.',
      operationId: 'deleteOrganization',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Delete the organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/capacity',
    describeRoute({
      description: 'Returns a list of facilities and plans with their current capacity.',
      operationId: 'findOrganizationCapacityPerFacility',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                capacity: {
                  am6: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  da11: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  sv15: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                },
              },
              schema: resolver(CapacityListSchema),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
      },
      summary: 'View available hardware plans per Facility for given organization',
      tags: ['Capacity'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/capacity/metros',
    describeRoute({
      description: 'Returns a list of metros and plans with their current capacity.',
      operationId: 'findOrganizationCapacityPerMetro',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                capacity: {
                  am: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  da: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                  dc: {
                    'c2.medium.x86': { level: 'string' },
                    'm2.xlarge.x86': { level: 'string' },
                  },
                },
              },
              schema: resolver(CapacityListSchema),
            },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
      },
      summary: 'View available hardware plans per Metro for given organization',
      tags: ['Capacity'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/customdata',
    describeRoute({
      description: 'Provides the custom metadata stored for this organization in json format',
      operationId: 'findOrganizationCustomdata',
      responses: {
        '200': { description: 'ok' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve the custom metadata of an organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/devices',
    describeRoute({
      description: 'Provides a collection of devices for a given organization.',
      operationId: 'findOrganizationDevices',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all devices of an organization',
      tags: ['Devices'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'search?': 'string',
        'categories?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
        ),
        'facility?': 'string',
        'hostname?': 'string',
        'reserved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': 'string',
        'type?': 'string',
        'has_termination_time?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/events',
    describeRoute({
      description: 'Returns a list of events for a single organization',
      operationId: 'findOrganizationEvents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: "Retrieve organization's events",
      tags: ['Events'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/facilities',
    describeRoute({
      deprecated: true,
      description: 'Returns a listing of available datacenters for the given organization',
      operationId: 'findFacilitiesByOrganization',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FacilityListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all facilities visible by the organization',
      tags: ['Facilities'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/firmware-sets',
    describeRoute({
      description: 'Returns all firmware sets associated with the organization.',
      operationId: 'getOrganizationFirmwareSets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FirmwareSetListResponseSchema) } },
          description: 'Successful operation',
        },
        '401': {
          description:
            'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
        },
        '404': {
          description:
            'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: "Get Organization's Firmware Sets",
      tags: ['Firmware Sets'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/invitations',
    describeRoute({
      description: 'Returns all invitations in an organization.',
      operationId: 'findOrganizationInvitations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvitationListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve organization invitations',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/invitations',
    describeRoute({
      description:
        'In order to add a user to an organization, they must first be invited.\nTo invite to several projects the parameter `projects_ids:[a,b,c]` can be used',
      operationId: 'createOrganizationInvitation',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvitationSchema) } },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create an invitation for an organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', InvitationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/invoices',
    describeRoute({
      description: 'Returns all invoices for an organization',
      operationId: 'findOrganizationInvoices',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InvoiceListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all invoices for an organization',
      tags: ['Invoices'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/operating-systems',
    describeRoute({
      description: 'Returns a listing of available operating systems for the given organization',
      operationId: 'findOperatingSystemsByOrganization',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperatingSystemListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all operating systems visible by the organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/payment-methods',
    describeRoute({
      description: 'Returns all payment methods of an organization.',
      operationId: 'findOrganizationPaymentMethods',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentMethodListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all payment methods of an organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/payment-methods',
    describeRoute({
      description: 'Creates a payment method.',
      operationId: 'createPaymentMethod',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PaymentMethodSchema) } },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create a payment method for the given organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', PaymentMethodCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/plans',
    describeRoute({
      description: 'Returns a listing of available plans for the given organization',
      operationId: 'findPlansByOrganization',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlanListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all plans visible by the organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/projects',
    describeRoute({
      description: 'Returns a collection of projects that belong to the organization.',
      operationId: 'findOrganizationProjects',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProjectListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
      },
      summary: 'Retrieve all projects of an organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'name?': 'string',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/projects',
    describeRoute({
      description: 'Creates a new project for the organization',
      operationId: 'createOrganizationProject',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ProjectSchema) } },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create a project for the organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', ProjectCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/transfers',
    describeRoute({
      description:
        'Provides a collection of project transfer requests from or to the organization.',
      operationId: 'findOrganizationTransfers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransferRequestListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
      },
      summary: 'Retrieve all project transfer requests from or to an organization',
      tags: ['Organizations'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organization_id/connections',
    describeRoute({
      description: 'List the connections belonging to the organization',
      operationId: 'organizationListInterconnections',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InterconnectionListSchema) } },
          description: 'ok',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'List organization connections',
      tags: ['Interconnections'],
    }),
    validator('param', type({ organization_id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organization_id/connections',
    describeRoute({
      description:
        'Creates a new interconnection request. A Project ID must be specified in the request body for connections on shared ports.',
      operationId: 'createOrganizationInterconnection',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InterconnectionSchema) } },
          description: 'created',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Request a new interconnection for the organization',
      tags: ['Interconnections'],
    }),
    validator('param', type({ organization_id: 'string.uuid' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', CreateOrganizationInterconnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
