import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(NetlicensingSchema)) },
            'application/xml': { schema: resolver(z.array(NetlicensingSchema)) },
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
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          }),
        description: z.string().meta({ description: 'Product description.' }).exactOptional(),
        licenseeAutoCreate: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', non-existing Licensees will be created at first validation attempt.",
          })
          .exactOptional(),
        licensingInfo: z.string().meta({ description: 'Licensing information.' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Product name. Together with the version identifies the Product for the end customer.',
          }),
        number: z
          .string()
          .meta({
            description:
              'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
          })
          .exactOptional(),
        vatMode: z
          .enum(['GROSS', 'NET'])
          .meta({ description: 'Vat mode for Product. Supported types: GROSS, NET' })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description: 'Product version. Convenience parameter, additional to the Product name.',
          }),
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
    validator('param', z.object({ productNumber: z.string() })),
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
    validator('param', z.object({ productNumber: z.string() })),
    validator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Product description.' }).exactOptional(),
        licenseeAutoCreate: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', non-existing Licensees will be created at first validation attempt.",
          })
          .exactOptional(),
        licensingInfo: z.string().meta({ description: 'Licensing information.' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Product name. Together with the version identifies the Product for the end customer.',
          })
          .exactOptional(),
        number: z.string().meta({ description: 'New Product number (update)' }).exactOptional(),
        vatMode: z
          .enum(['GROSS', 'NET'])
          .meta({ description: 'Vat mode for Product. Supported types: GROSS, NET' })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description: 'Product version. Convenience parameter, additional to the Product name.',
          })
          .exactOptional(),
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
    validator('param', z.object({ productNumber: z.string() })),
    validator('query', z.object({ forceCascade: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
