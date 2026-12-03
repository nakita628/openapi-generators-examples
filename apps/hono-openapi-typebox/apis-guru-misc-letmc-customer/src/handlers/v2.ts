import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v2Handler = new Hono()
  .get(
    '/v2/customer/:shortName/branch/branches',
    describeRoute({
      deprecated: false,
      operationId: 'BranchController_GetBranches',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BranchModelResultsSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(BranchModelResultsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BranchModelResultsSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BranchModelResultsSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'All branches defined for a company',
      tags: ['BranchController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          count: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(BranchModelSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(BranchModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BranchModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(BranchModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a specific branch given its unique Object ID (OID)',
      tags: ['BranchController'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ shortName: Type.String(), branchID: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(LandlordAccountingModelSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(LandlordAccountingModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get the accounting details for the landlord.',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Download a Document',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ token: Type.String(), ID: Type.String() })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Generate a Inventory PDF for a tenancy',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ token: Type.String(), tenancyID: Type.String() })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get an invoice pdf belonging to the landlord.',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ token: Type.String(), invoiceID: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LandlordCrmEntrySchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(LandlordCrmEntrySchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LandlordCrmEntrySchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(LandlordCrmEntrySchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: "Retrieve landlord's CRM ID",
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(LandlordMaintenanceModelSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(LandlordMaintenanceModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get Active maintenance jobs.',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(LandlordProfitLossModelSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(LandlordProfitLossModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Generate a Profit and Loss Report',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(LandlordRentArrearsModelSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(LandlordRentArrearsModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Rent Arrears',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Generate a Self Assessment Tax Report',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          yearEnd: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(LandlordSettingsModelSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(LandlordSettingsModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get contact details of all linked landlords.',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(LandlordSummaryModelSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(LandlordSummaryModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get the summary details for the landlord.',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(LandlordTenancyModelSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(LandlordTenancyModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get tenancy details.',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ token: Type.String(), tenancyID: Type.String() })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
      },
      summary: 'Post tenancy maintenance preferences:-',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          tenancyID: Type.String(),
          name: Type.String(),
          notes: Type.String(),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Generate a Tenancy Agreement Copy (PDF)',
      tags: ['LandlordController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ token: Type.String(), tenancyID: Type.String() })),
    ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Downloads the photo of a property given the photo ID.',
      tags: ['PhotoController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          photoID: Type.String(),
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(LandlordPhotoModelResultsSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(LandlordPhotoModelResultsSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(LandlordPhotoModelResultsSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(LandlordPhotoModelResultsSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'A collection showing all the photos linked to a specific block, property or room',
      tags: ['PropertyController'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ shortName: Type.String(), propertyID: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          offset: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          count: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets information about the currently logged on customer.',
      tags: ['SessionController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'OK',
        },
      },
      summary: 'Login as a customer given their username and password.',
      tags: ['SessionController'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ username: Type.String(), password: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          email: Type.String(),
          title: Type.String(),
          forename: Type.String(),
          surname: Type.String(),
          propertyAddress: Type.String(),
          contactDetails: Type.String(),
          branchID: Type.Optional(Type.String()),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          oldPassword: Type.String(),
          newPassword: Type.String(),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ shortName: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
