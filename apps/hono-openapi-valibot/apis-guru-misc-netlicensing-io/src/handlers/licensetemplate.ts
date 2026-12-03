import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NetlicensingSchema } from '../components'

export const licensetemplateHandler = new Hono()
  .get(
    '/licensetemplate',
    describeRoute({
      description: 'Return a list of all License Templates for the current Vendor',
      operationId: 'listLicenseTemplates',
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
      summary: 'List License Templates',
      tags: ['License Template'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensetemplate',
    describeRoute({
      description: 'Creates a new License Template',
      operationId: 'createLicenseTemplate',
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
      summary: 'Create License Template',
      tags: ['License Template'],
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
            "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
          ),
        ),
        automatic: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
            ),
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies currency for the License price. Check data types to discover which currencies are supported.',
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
              "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
            ),
          ),
        ),
        hideLicenses: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
            ),
          ),
        ),
        licenseType: v.pipe(
          v.string(),
          v.description(
            'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
          ),
        ),
        maxSessions: v.optional(
          v.pipe(v.string(), v.description("Mandatory for 'FLOATING' License Type.")),
        ),
        name: v.pipe(
          v.string(),
          v.description('License Template name to create License Template object'),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique number (across all Products of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
            ),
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
              'Price for the License. If >0, it must always be accompanied by the currency specification.',
            ),
          ),
        ),
        productModuleNumber: v.pipe(
          v.string(),
          v.description('Number of Product Module to create License Template object'),
        ),
        quantity: v.optional(
          v.pipe(
            v.string(),
            v.description("Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model."),
          ),
        ),
        quota: v.optional(
          v.pipe(v.string(), v.description("Mandatory for 'Quota' License Model.")),
        ),
        timeVolume: v.optional(
          v.pipe(v.string(), v.description("Mandatory for 'TIMEVOLUME' License Type.")),
        ),
        timeVolumePeriod: v.optional(
          v.pipe(v.string(), v.description("For 'TIMEVOLUME' License Type.")),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licensetemplate/:licenseTemplateNumber',
    describeRoute({
      description: "Return a License Template by 'licenseTemplateNumber'",
      operationId: 'getLicenseTemplate',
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
      summary: 'Get License Template',
      tags: ['License Template'],
    }),
    validator('param', v.object({ licenseTemplateNumber: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensetemplate/:licenseTemplateNumber',
    describeRoute({
      description:
        'Sets the provided properties to a License Template. Return an updated License Template',
      operationId: 'updateLicenseTemplate',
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
      summary: 'Update License Template',
      tags: ['License Template'],
    }),
    validator('param', v.object({ licenseTemplateNumber: v.string() })),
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
              "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
            ),
          ),
          automatic: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
            ),
          ),
          currency: v.pipe(
            v.string(),
            v.description(
              'Specifies currency for the License price. Check data types to discover which currencies are supported.',
            ),
          ),
          hidden: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
            ),
          ),
          hideLicenses: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
            ),
          ),
          licenseType: v.pipe(
            v.string(),
            v.description(
              'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
            ),
          ),
          maxSessions: v.pipe(v.string(), v.description("Mandatory for 'FLOATING' License Type.")),
          name: v.pipe(v.string(), v.description('Name for the Licensed item')),
          number: v.pipe(v.string(), v.description('New License Template number (update).')),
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
              'Price for the License. If >0, it must always be accompanied by the currency specification.',
            ),
          ),
          quantity: v.pipe(
            v.string(),
            v.description("Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model."),
          ),
          quota: v.pipe(v.string(), v.description("Mandatory for 'Quota' License Model.")),
          timeVolume: v.pipe(v.string(), v.description("Mandatory for 'TIMEVOLUME' License Type.")),
          timeVolumePeriod: v.pipe(v.string(), v.description("For 'TIMEVOLUME' License Type.")),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/licensetemplate/:licenseTemplateNumber',
    describeRoute({
      description: "Delete a License Template by 'number'.",
      operationId: 'deleteLicenseTemplate',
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
      summary: 'Delete License Template',
      tags: ['License Template'],
    }),
    validator('param', v.object({ licenseTemplateNumber: v.string() })),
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
