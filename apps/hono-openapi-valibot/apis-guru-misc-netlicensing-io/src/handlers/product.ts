import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(NetlicensingSchema)) },
            'application/xml': { schema: resolver(v.array(NetlicensingSchema)) },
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
      v.object({
        active: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Product description.'))),
        licenseeAutoCreate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', non-existing Licensees will be created at first validation attempt.",
            ),
          ),
        ),
        licensingInfo: v.optional(v.pipe(v.string(), v.description('Licensing information.'))),
        name: v.pipe(
          v.string(),
          v.description(
            'Product name. Together with the version identifies the Product for the end customer.',
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
            ),
          ),
        ),
        vatMode: v.optional(
          v.pipe(
            v.picklist(['GROSS', 'NET']),
            v.description('Vat mode for Product. Supported types: GROSS, NET'),
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description('Product version. Convenience parameter, additional to the Product name.'),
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
    validator('param', v.object({ productNumber: v.string() })),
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
    validator('param', v.object({ productNumber: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({
          active: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
            ),
          ),
          description: v.pipe(v.string(), v.description('Product description.')),
          licenseeAutoCreate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', non-existing Licensees will be created at first validation attempt.",
            ),
          ),
          licensingInfo: v.pipe(v.string(), v.description('Licensing information.')),
          name: v.pipe(
            v.string(),
            v.description(
              'Product name. Together with the version identifies the Product for the end customer.',
            ),
          ),
          number: v.pipe(v.string(), v.description('New Product number (update)')),
          vatMode: v.pipe(
            v.picklist(['GROSS', 'NET']),
            v.description('Vat mode for Product. Supported types: GROSS, NET'),
          ),
          version: v.pipe(
            v.string(),
            v.description(
              'Product version. Convenience parameter, additional to the Product name.',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ productNumber: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          forceCascade: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
