import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BranchModelSchema,
  BranchModelResultsSchema,
  LandlordAccountingModelSchema,
  LandlordCrmEntrySchema,
  LandlordMaintenanceModelSchema,
  LandlordPhotoModelResultsSchema,
  LandlordProfitLossModelSchema,
  LandlordRentArrearsModelSchema,
  LandlordSettingsModelSchema,
  LandlordSummaryModelSchema,
  LandlordTenancyModelSchema,
  ObjectSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/customer/:shortName/branch/branches',
    describeRoute({
      deprecated: false,
      operationId: 'BranchController_GetBranches',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BranchModelResultsSchema) },
            'application/xml': { schema: resolver(BranchModelResultsSchema) },
            'text/json': { schema: resolver(BranchModelResultsSchema) },
            'text/xml': { schema: resolver(BranchModelResultsSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'All branches defined for a company',
      tags: ['BranchController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator(
      'query',
      z.object({
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        count: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/branch/branches/:branchID',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BranchModelSchema) },
            'application/xml': { schema: resolver(BranchModelSchema) },
            'text/json': { schema: resolver(BranchModelSchema) },
            'text/xml': { schema: resolver(BranchModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a specific branch given its unique Object ID (OID)',
      tags: ['BranchController'],
    }),
    validator('param', z.object({ shortName: z.string(), branchID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/accounting',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetAccounts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LandlordAccountingModelSchema) },
            'text/json': { schema: resolver(LandlordAccountingModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get the accounting details for the landlord.',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/document',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Download a Document',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string(), ID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/inventory',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetInvetoryReport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Generate a Inventory PDF for a tenancy',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string(), tenancyID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/invoice',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetInvoice',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get an invoice pdf belonging to the landlord.',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string(), invoiceID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/landlordcrmentries',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetLandlordCrmEntries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(LandlordCrmEntrySchema)) },
            'application/xml': { schema: resolver(z.array(LandlordCrmEntrySchema)) },
            'text/json': { schema: resolver(z.array(LandlordCrmEntrySchema)) },
            'text/xml': { schema: resolver(z.array(LandlordCrmEntrySchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Retrieve landlord's CRM ID",
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/maintenance',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetMaintenanceJobs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LandlordMaintenanceModelSchema) },
            'text/json': { schema: resolver(LandlordMaintenanceModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get Active maintenance jobs.',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/profitloss',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetProfitLossReport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LandlordProfitLossModelSchema) },
            'text/json': { schema: resolver(LandlordProfitLossModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Generate a Profit and Loss Report',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/rentarrears',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetRentArrears',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LandlordRentArrearsModelSchema) },
            'text/json': { schema: resolver(LandlordRentArrearsModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Rent Arrears',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/sas',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetSASReport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Generate a Self Assessment Tax Report',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator(
      'query',
      z.object({
        token: z.string(),
        yearEnd: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/settings',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetSettings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LandlordSettingsModelSchema) },
            'text/json': { schema: resolver(LandlordSettingsModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get contact details of all linked landlords.',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/summary',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetSummaryDetails',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LandlordSummaryModelSchema) },
            'text/json': { schema: resolver(LandlordSummaryModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get the summary details for the landlord.',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancy',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetTenancy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LandlordTenancyModelSchema) },
            'text/json': { schema: resolver(LandlordTenancyModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get tenancy details.',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string(), tenancyID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/landlord/tenancy/maintenance/preference',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_CreateMaintenancePreference',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
          },
          description: 'OK',
        },
      },
      summary: 'Post tenancy maintenance preferences:-',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator(
      'query',
      z.object({ token: z.string(), tenancyID: z.string(), name: z.string(), notes: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancyagreement',
    describeRoute({
      deprecated: false,
      operationId: 'LandlordController_GetTenancyAgreementReport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Generate a Tenancy Agreement Copy (PDF)',
      tags: ['LandlordController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string(), tenancyID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/photo/download',
    describeRoute({
      deprecated: false,
      operationId: 'PhotoController_GetPhotoDownload',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ObjectSchema) },
            'application/xml': { schema: resolver(ObjectSchema) },
            'text/json': { schema: resolver(ObjectSchema) },
            'text/xml': { schema: resolver(ObjectSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Downloads the photo of a property given the photo ID.',
      tags: ['PhotoController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator(
      'query',
      z.object({
        token: z.string(),
        photoID: z.string(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/property/:propertyID/photos',
    describeRoute({
      deprecated: false,
      operationId: 'PropertyController_GetPropertiesPhotos',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LandlordPhotoModelResultsSchema) },
            'application/xml': { schema: resolver(LandlordPhotoModelResultsSchema) },
            'text/json': { schema: resolver(LandlordPhotoModelResultsSchema) },
            'text/xml': { schema: resolver(LandlordPhotoModelResultsSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'A collection showing all the photos linked to a specific block, property or room',
      tags: ['PropertyController'],
    }),
    validator('param', z.object({ shortName: z.string(), propertyID: z.string() })),
    validator(
      'query',
      z.object({
        token: z.string(),
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        count: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/:shortName/session',
    describeRoute({
      deprecated: false,
      operationId: 'SessionController_GetSessionInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets information about the currently logged on customer.',
      tags: ['SessionController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session',
    describeRoute({
      deprecated: false,
      operationId: 'SessionController_Login',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
          },
          description: 'OK',
        },
      },
      summary: 'Login as a customer given their username and password.',
      tags: ['SessionController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ username: z.string(), password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customer/:shortName/session',
    describeRoute({
      deprecated: false,
      operationId: 'SessionController_Logout',
      responses: { '204': { description: 'No Content' } },
      summary: 'Logout a customer previously logged in via the Login endpoint.',
      tags: ['SessionController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session/createlandlordlogin',
    describeRoute({
      deprecated: false,
      operationId: 'SessionController_CreateLandlordLogin',
      responses: { '204': { description: 'No Content' } },
      summary: 'Send a request to the in-tray to create a landlord login.',
      tags: ['SessionController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator(
      'query',
      z.object({
        email: z.string(),
        title: z.string(),
        forename: z.string(),
        surname: z.string(),
        propertyAddress: z.string(),
        contactDetails: z.string(),
        branchID: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/customer/:shortName/session/password',
    describeRoute({
      deprecated: false,
      operationId: 'SessionController_ChangePassword',
      responses: { '204': { description: 'No Content' } },
      summary: 'Change the password of a customer given their existing and new password.',
      tags: ['SessionController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator(
      'query',
      z.object({ token: z.string(), oldPassword: z.string(), newPassword: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customer/:shortName/session/resetpassword',
    describeRoute({
      deprecated: false,
      operationId: 'SessionController_ResetPassword',
      responses: { '204': { description: 'No Content' } },
      summary: "Reset the customer's password. An email will be sent out to reset.",
      tags: ['SessionController'],
    }),
    validator('param', z.object({ shortName: z.string() })),
    validator('query', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
