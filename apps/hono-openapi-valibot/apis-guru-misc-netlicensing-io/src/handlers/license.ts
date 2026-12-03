import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NetlicensingSchema } from '../components'

export const licenseHandler = new Hono()
  .get(
    '/license',
    describeRoute({
      description: 'Return a list of all Licenses for the current Vendor',
      operationId: 'listLicenses',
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
      summary: 'List Licenses',
      tags: ['License'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/license',
    describeRoute({
      description: 'Creates a new License',
      operationId: 'createLicense',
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
      summary: 'Create License',
      tags: ['License'],
    }),
    validator(
      'form',
      v.object({
        active: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
            ),
          ),
        ),
        hidden: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
            ),
          ),
        ),
        licenseTemplateNumber: v.string(),
        licenseeNumber: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
            ),
          ),
        ),
        number: v.optional(v.string()),
        parentfeature: v.optional(
          v.pipe(
            v.string(),
            v.description("Mandatory for 'TIMEVOLUME' License Type and 'RENTAL' licensing model"),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Price for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
            ),
          ),
        ),
        quantity: v.optional(
          v.pipe(v.string(), v.description("Mandatory for 'Pay-per-Use' License Model.")),
        ),
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("Mandatory for 'TIMEVOLUME' License Type."),
          ),
        ),
        timeVolume: v.optional(
          v.pipe(v.string(), v.description("Mandatory for 'TIMEVOLUME' License Type.")),
        ),
        timeVolumePeriod: v.optional(
          v.pipe(v.string(), v.description("For 'TIMEVOLUME' License Type.")),
        ),
        usedQuantity: v.optional(
          v.pipe(v.string(), v.description("Mandatory for 'Pay-per-Use' License Model.")),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/license/:licenseNumber',
    describeRoute({
      description: "Get License by a 'licenseNumber'",
      operationId: 'getLicense',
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
      summary: 'Get License',
      tags: ['License'],
    }),
    validator('param', v.object({ licenseNumber: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/license/:licenseNumber',
    describeRoute({
      description: "Update License by a 'licenseNumber'",
      operationId: 'updateLicense',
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
      summary: 'Update License',
      tags: ['License'],
    }),
    validator('param', v.object({ licenseNumber: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          currency: v.pipe(
            v.string(),
            v.description(
              'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
            ),
          ),
          hidden: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
            ),
          ),
          number: v.pipe(
            v.string(),
            v.description(
              'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
            ),
          ),
          parentfeature: v.string(),
          price: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description(
              'Price for the License. If > 0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
            ),
          ),
          quantity: v.pipe(v.string(), v.description("Mandatory for 'Pay-per-Use' License Model.")),
          startDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("For 'TIMEVOLUME' License type"),
          ),
          timeVolume: v.pipe(v.string(), v.description("Mandatory for 'TIMEVOLUME' License Type.")),
          timeVolumePeriod: v.pipe(v.string(), v.description("For 'TIMEVOLUME' License Type.")),
          usedQuantity: v.pipe(
            v.string(),
            v.description("Mandatory for 'Pay-per-Use' License Model."),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/license/:licenseNumber',
    describeRoute({
      description: "Delete License by a 'licenseNumber'",
      operationId: 'deleteLicense',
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
      summary: 'Delete License',
      tags: ['License'],
    }),
    validator('param', v.object({ licenseNumber: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
