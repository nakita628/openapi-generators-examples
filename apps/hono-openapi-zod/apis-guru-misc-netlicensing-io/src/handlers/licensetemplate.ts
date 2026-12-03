import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
          }),
        automatic: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
          })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'Specifies currency for the License price. Check data types to discover which currencies are supported.',
          })
          .exactOptional(),
        hidden: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
          })
          .exactOptional(),
        hideLicenses: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
          })
          .exactOptional(),
        licenseType: z
          .string()
          .meta({
            description:
              'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
          }),
        maxSessions: z
          .string()
          .meta({ description: "Mandatory for 'FLOATING' License Type." })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'License Template name to create License Template object' }),
        number: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the License Template. Vendor can assign this number when creating a License Template or let NetLicensing generate one. Read-only after creation of the first License from this License Template.',
          })
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Price for the License. If >0, it must always be accompanied by the currency specification.',
          })
          .exactOptional(),
        productModuleNumber: z
          .string()
          .meta({ description: 'Number of Product Module to create License Template object' }),
        quantity: z
          .string()
          .meta({ description: "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model." })
          .exactOptional(),
        quota: z
          .string()
          .meta({ description: "Mandatory for 'Quota' License Model." })
          .exactOptional(),
        timeVolume: z
          .string()
          .meta({ description: "Mandatory for 'TIMEVOLUME' License Type." })
          .exactOptional(),
        timeVolumePeriod: z
          .string()
          .meta({ description: "For 'TIMEVOLUME' License Type." })
          .exactOptional(),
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
    validator('param', z.object({ licenseTemplateNumber: z.string() })),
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
    validator('param', z.object({ licenseTemplateNumber: z.string() })),
    validator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the License Template is disabled. Licensee can not obtain any new Licenses off this License Template.",
          })
          .exactOptional(),
        automatic: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', every new Licensee automatically gets one License out of this License Template on creation. Automatic Licenses must have their price set to 0.",
          })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'Specifies currency for the License price. Check data types to discover which currencies are supported.',
          })
          .exactOptional(),
        hidden: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', this License Template is not shown in NetLicensing Shop as offered for purchase.",
          })
          .exactOptional(),
        hideLicenses: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', Licenses from this License Template are not visible to the end customer, but participate in validation.",
          })
          .exactOptional(),
        licenseType: z
          .string()
          .meta({
            description:
              'Type of Licenses created from this License Template. Supported types: FEATURE, TIMEVOLUME, FLOATING, QUANTITY',
          })
          .exactOptional(),
        maxSessions: z
          .string()
          .meta({ description: "Mandatory for 'FLOATING' License Type." })
          .exactOptional(),
        name: z.string().meta({ description: 'Name for the Licensed item' }).exactOptional(),
        number: z
          .string()
          .meta({ description: 'New License Template number (update).' })
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description:
              'Price for the License. If >0, it must always be accompanied by the currency specification.',
          })
          .exactOptional(),
        quantity: z
          .string()
          .meta({ description: "Mandatory for 'Pay-per-Use' and 'Node-Locked' License Model." })
          .exactOptional(),
        quota: z
          .string()
          .meta({ description: "Mandatory for 'Quota' License Model." })
          .exactOptional(),
        timeVolume: z
          .string()
          .meta({ description: "Mandatory for 'TIMEVOLUME' License Type." })
          .exactOptional(),
        timeVolumePeriod: z
          .string()
          .meta({ description: "For 'TIMEVOLUME' License Type." })
          .exactOptional(),
      }),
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
    validator('param', z.object({ licenseTemplateNumber: z.string() })),
    validator('query', z.object({ forceCascade: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
