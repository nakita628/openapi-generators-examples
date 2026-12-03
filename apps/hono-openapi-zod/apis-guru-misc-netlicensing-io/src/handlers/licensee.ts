import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

export const licenseeHandler = new Hono()
  .get(
    '/licensee',
    describeRoute({
      description: 'Return a list of all Licensees for the current Vendor',
      operationId: 'listLicensees',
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
      summary: 'List Licensees',
      tags: ['Licensee'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee',
    describeRoute({
      description: 'Creates a new Licensee',
      operationId: 'createLicensee',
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
      summary: 'Create Licensee',
      tags: ['Licensee'],
    }),
    validator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
          }),
        markedForTransfer: z
          .stringbool()
          .meta({ description: 'Mark Licensee for transfer.' })
          .exactOptional(),
        name: z.string().exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
          })
          .exactOptional(),
        productNumber: z
          .string()
          .meta({ description: "'productNumber' to assign new Licensee object" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licensee/:licenseeNumber',
    describeRoute({
      description: "Return a Licensee by 'licenseeNumber'",
      operationId: 'getLicensee',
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
      summary: 'Get Licensee',
      tags: ['Licensee'],
    }),
    validator('param', z.object({ licenseeNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber',
    describeRoute({
      description: 'Sets the provided properties to a Licensee. Return an updated Licensee',
      operationId: 'updateLicensee',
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
      summary: 'Update Licensee',
      tags: ['Licensee'],
    }),
    validator('param', z.object({ licenseeNumber: z.string() })),
    validator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
          })
          .exactOptional(),
        markedForTransfer: z
          .stringbool()
          .meta({ description: 'Mark Licensee for transfer.' })
          .exactOptional(),
        name: z.string().exactOptional(),
        number: z.string().meta({ description: 'New Licensee number (update).' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/licensee/:licenseeNumber',
    describeRoute({
      description: "Delete a Licensee by 'number'",
      operationId: 'deleteLicensee',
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
      summary: 'Delete Licensee',
      tags: ['Licensee'],
    }),
    validator('param', z.object({ licenseeNumber: z.string() })),
    validator('query', z.object({ forceCascade: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/transfer',
    describeRoute({
      description: 'Licenses transfer between Licensees',
      operationId: 'transferLicenses',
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
      summary: 'Transfer Licenses',
      tags: ['Licensee'],
    }),
    validator('param', z.object({ licenseeNumber: z.string() })),
    validator(
      'form',
      z.object({
        sourceLicenseeNumber: z
          .string()
          .meta({ description: 'Licensee number which Licenses to be transferred' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/validate',
    describeRoute({
      description: 'Validates active Licenses of the Licensee',
      operationId: 'validateLicensee',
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
      summary: 'Validate Licensee',
      tags: ['Licensee'],
    }),
    validator('param', z.object({ licenseeNumber: z.string() })),
    validator(
      'form',
      z.object({
        action: z
          .enum(['checkOut', 'checkIn'])
          .meta({
            description:
              "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
          })
          .exactOptional(),
        licenseeName: z
          .string()
          .meta({
            description:
              'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
          })
          .exactOptional(),
        nodeSecret: z
          .string()
          .meta({ description: "'Node-Locked' licensing model: specifies unique secret" })
          .exactOptional(),
        productModuleNumber: z
          .string()
          .meta({ description: "'Node-Locked' licensing model: product module number" })
          .exactOptional(),
        productNumber: z
          .string()
          .meta({
            description:
              "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
          })
          .exactOptional(),
        sessionId: z
          .string()
          .meta({ description: "'Floating' licensing model: specifies unique session identifier" })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
