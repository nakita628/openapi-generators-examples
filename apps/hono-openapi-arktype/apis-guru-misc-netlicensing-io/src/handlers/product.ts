import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

export const productHandler = new Hono()
  .get(
    '/product',
    describeRoute({
      description: 'Return a list of all configured Products for the current Vendor',
      operationId: 'listProducts',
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
      summary: 'List Products',
      tags: ['Product'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product',
    describeRoute({
      description: 'Creates a new Product',
      operationId: 'createProduct',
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
      summary: 'Create Product',
      tags: ['Product'],
    }),
    validator(
      'form',
      type({
        active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          ),
        'description?': type('string').describe('Product description.'),
        'licenseeAutoCreate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'true', non-existing Licensees will be created at first validation attempt.",
          ),
        'licensingInfo?': type('string').describe('Licensing information.'),
        name: type('string').describe(
          'Product name. Together with the version identifies the Product for the end customer.',
        ),
        'number?': type('string').describe(
          'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
        ),
        'vatMode?': type("'GROSS' | 'NET'").describe(
          'Vat mode for Product. Supported types: GROSS, NET',
        ),
        version: type('string').describe(
          'Product version. Convenience parameter, additional to the Product name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/:productNumber',
    describeRoute({
      description: "Return a Product by 'productNumber'",
      operationId: 'productNumber',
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
      summary: 'Get Product',
      tags: ['Product'],
    }),
    validator('param', type({ productNumber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product/:productNumber',
    describeRoute({
      description: 'Sets the provided properties to a Product. Return an updated Product',
      operationId: 'updateProduct',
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
      summary: 'Update Product',
      tags: ['Product'],
    }),
    validator('param', type({ productNumber: 'string' })),
    validator(
      'form',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          ),
        'description?': type('string').describe('Product description.'),
        'licenseeAutoCreate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'true', non-existing Licensees will be created at first validation attempt.",
          ),
        'licensingInfo?': type('string').describe('Licensing information.'),
        'name?': type('string').describe(
          'Product name. Together with the version identifies the Product for the end customer.',
        ),
        'number?': type('string').describe('New Product number (update)'),
        'vatMode?': type("'GROSS' | 'NET'").describe(
          'Vat mode for Product. Supported types: GROSS, NET',
        ),
        'version?': type('string').describe(
          'Product version. Convenience parameter, additional to the Product name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/product/:productNumber',
    describeRoute({
      description: "Delete a Product by 'number'",
      operationId: 'deleteProduct',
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
      summary: 'Delete Product',
      tags: ['Product'],
    }),
    validator('param', type({ productNumber: 'string' })),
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
