import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

export const productmoduleHandler = new Hono()
  .get(
    '/productmodule',
    describeRoute({
      description: 'Return a list of all Product Modules for the current Vendor',
      operationId: 'listProductModules',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(NetlicensingSchema).array()) },
            'application/xml': { schema: resolver(type(NetlicensingSchema).array()) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'List Product Modules',
      tags: ['Product Module'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/productmodule',
    describeRoute({
      description: 'Creates a new Product Module',
      operationId: 'createProductModule',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '402': { description: 'Quota exceeded' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Create Product Module',
      tags: ['Product Module'],
    }),
    validator(
      'form',
      type({
        active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
          ),
        'licenseTemplate?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'TIMEVOLUME' | 'FEATURE'").array(),
          )
          .describe("License Template. Mandatory for 'Try &amp; Buy' licensing model."),
        licensingModel: type('string').describe(
          'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
        ),
        'maxCheckoutValidity?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("Maximum checkout validity (days). Mandatory for 'Floating' licensing model."),
        name: type('string').describe(
          'Product Module name that is visible to the end customers in NetLicensing Shop.',
        ),
        'nodeSecretMode?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'PREDEFINED' | 'CLIENT'").array(),
          )
          .describe("Secret Mode. Mandatory for 'Node-Locked' licensing model."),
        'number?': type('string').describe(
          'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
        ),
        productNumber: type('string').describe(
          'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
        ),
        'redThreshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("Remaining time volume for red level. Mandatory for 'Rental' licensing model."),
        'yellowThreshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/productmodule/:productModuleNumber',
    describeRoute({
      description: "Return a Product Module by 'productModuleNumber'",
      operationId: 'getProductModule',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Get Product Module',
      tags: ['Product Module'],
    }),
    validator('param', type({ productModuleNumber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/productmodule/:productModuleNumber',
    describeRoute({
      description:
        'Sets the provided properties to a Product Module. Return an updated Product Module',
      operationId: 'updateProductModule',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '402': { description: 'Quota exceeded' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Update Product Module',
      tags: ['Product Module'],
    }),
    validator('param', type({ productModuleNumber: 'string' })),
    validator(
      'form',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
          ),
        'licenseTemplate?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'TIMEVOLUME' | 'FEATURE'").array(),
          )
          .describe("License Template. Mandatory for 'Try &amp; Buy' licensing model."),
        'licensingModel?': type('string').describe(
          'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
        ),
        'maxCheckoutValidity?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("Maximum checkout validity (days). Mandatory for 'Floating' licensing model."),
        'name?': type('string').describe(
          'Product Module name that is visible to the end customers in NetLicensing Shop.',
        ),
        'nodeSecretMode?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'PREDEFINED' | 'CLIENT'").array(),
          )
          .describe("Secret Mode. Mandatory for 'Node-Locked' licensing model."),
        'number?': type('string').describe('New Product Module number (update).'),
        'redThreshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("Remaining time volume for red level. Mandatory for 'Rental' licensing model."),
        'yellowThreshold?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/productmodule/:productModuleNumber',
    describeRoute({
      description: "Delete a Product Module by 'number'",
      operationId: 'deleteProductModule',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Delete Product Module',
      tags: ['Product Module'],
    }),
    validator('param', type({ productModuleNumber: 'string' })),
    validator(
      'query',
      type({
        'forceCascade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
