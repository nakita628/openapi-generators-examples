import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
          ),
        'markedForTransfer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Mark Licensee for transfer.'),
        'name?': 'string',
        'number?': type('string').describe(
          'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
        ),
        productNumber: type('string').describe("'productNumber' to assign new Licensee object"),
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
    validator('param', type({ licenseeNumber: 'string' })),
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
    validator('param', type({ licenseeNumber: 'string' })),
    validator(
      'form',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
          ),
        'markedForTransfer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Mark Licensee for transfer.'),
        'name?': 'string',
        'number?': type('string').describe('New Licensee number (update).'),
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
    validator('param', type({ licenseeNumber: 'string' })),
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
    validator('param', type({ licenseeNumber: 'string' })),
    validator(
      'form',
      type({
        sourceLicenseeNumber: type('string').describe(
          'Licensee number which Licenses to be transferred',
        ),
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
    validator('param', type({ licenseeNumber: 'string' })),
    validator(
      'form',
      type({
        'action?': type("'checkOut' | 'checkIn'").describe(
          "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
        ),
        'licenseeName?': type('string').describe(
          'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
        ),
        'nodeSecret?': type('string').describe(
          "'Node-Locked' licensing model: specifies unique secret",
        ),
        'productModuleNumber?': type('string').describe(
          "'Node-Locked' licensing model: product module number",
        ),
        'productNumber?': type('string').describe(
          "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
        ),
        'sessionId?': type('string').describe(
          "'Floating' licensing model: specifies unique session identifier",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
