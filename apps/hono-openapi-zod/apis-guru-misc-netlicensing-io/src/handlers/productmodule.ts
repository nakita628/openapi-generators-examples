import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
          }),
        licenseTemplate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['TIMEVOLUME', 'FEATURE']).default('TIMEVOLUME')),
          )
          .meta({ description: "License Template. Mandatory for 'Try &amp; Buy' licensing model." })
          .exactOptional(),
        licensingModel: z
          .string()
          .meta({
            description:
              'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
          }),
        maxCheckoutValidity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Product Module name that is visible to the end customers in NetLicensing Shop.',
          }),
        nodeSecretMode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['PREDEFINED', 'CLIENT']).default('PREDEFINED')),
          )
          .meta({ description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." })
          .exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
          })
          .exactOptional(),
        productNumber: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Product Module. Vendor can assign this number when creating a Product Module or let NetLicensing generate one. Read-only after creation of the first Licensee for the Product.',
          }),
        redThreshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
          })
          .exactOptional(),
        yellowThreshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
          })
          .exactOptional(),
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
    validator('param', z.object({ productModuleNumber: z.string() })),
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
    validator('param', z.object({ productModuleNumber: z.string() })),
    validator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Product Module is disabled. Licensees can not obtain any new Licenses for this Product Module.",
          })
          .exactOptional(),
        licenseTemplate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['TIMEVOLUME', 'FEATURE']).default('TIMEVOLUME')),
          )
          .meta({ description: "License Template. Mandatory for 'Try &amp; Buy' licensing model." })
          .exactOptional(),
        licensingModel: z
          .string()
          .meta({
            description:
              'Licensing model applied to this Product Module. Defines what License Templates can be configured for the Product Module and how Licenses for this Product Module are processed during validation.',
          })
          .exactOptional(),
        maxCheckoutValidity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Maximum checkout validity (days). Mandatory for 'Floating' licensing model.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Product Module name that is visible to the end customers in NetLicensing Shop.',
          })
          .exactOptional(),
        nodeSecretMode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['PREDEFINED', 'CLIENT']).default('PREDEFINED')),
          )
          .meta({ description: "Secret Mode. Mandatory for 'Node-Locked' licensing model." })
          .exactOptional(),
        number: z
          .string()
          .meta({ description: 'New Product Module number (update).' })
          .exactOptional(),
        redThreshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Remaining time volume for red level. Mandatory for 'Rental' licensing model.",
          })
          .exactOptional(),
        yellowThreshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "Remaining time volume for yellow level. Mandatory for 'Rental' licensing model.",
          })
          .exactOptional(),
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
    validator('param', z.object({ productModuleNumber: z.string() })),
    validator('query', z.object({ forceCascade: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
