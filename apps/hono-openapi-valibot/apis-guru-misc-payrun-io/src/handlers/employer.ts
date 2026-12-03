import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AEAssessmentSchema,
  CisInstructionSchema,
  CisLineSchema,
  CisLineTypeSchema,
  CisTransactionSchema,
  CommentarySchema,
  DpsMessageSchema,
  EmployeeSchema,
  EmployeeSecretSchema,
  EmployeeSummarySchema,
  EmployerSchema,
  EmployerSecretSchema,
  EmployerSummarySchema,
  ErrorModelSchema,
  HolidaySchemeSchema,
  JournalInstructionSchema,
  JournalLineSchema,
  LinkSchema,
  LinkCollectionSchema,
  NominalCodeSchema,
  PayCodeSchema,
  PayInstructionSchema,
  PayLineSchema,
  PayRunSchema,
  PayScheduleSchema,
  PensionSchema,
  ReportLineSchema,
  ReportingInstructionSchema,
  RtiTransactionBaseSchema,
  SubContractorSchema,
  TagSchema,
  ThirdPartyTransactionSchema,
} from '../components'

export const employerHandler = new Hono()
  .get(
    '/Employer/:EmployerId',
    describeRoute({
      description: 'Get the specified employer object',
      operationId: 'GetEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployerSchema) } },
          description: 'The employer object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the employer',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId',
    describeRoute({
      description: 'Updates the existing specified employer object',
      operationId: 'PutEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployerSchema) } },
          description: 'The employer object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Updates the Employer',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId',
    describeRoute({
      description: 'Delete the specified employer',
      operationId: 'DeleteEmployer',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an Employer',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId',
    describeRoute({
      description: 'Patches the specified employer with the supplied values',
      operationId: 'PatchEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployerSchema) } },
          description: 'The employer object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Patches the employer',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    describeRoute({
      description: 'Gets the specified CIS line type from employer.',
      operationId: 'GetCisLineTypeFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CisLineTypeSchema) } },
          description: 'The cis line type object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS line type from employer',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), CisLineTypeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    describeRoute({
      description: 'Updates the existing specified CIS line type object',
      operationId: 'PutCisLineTypeIntoEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CisLineTypeSchema) } },
          description: 'The cis line type object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Updates the CIS line type',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), CisLineTypeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', CisLineTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    describeRoute({
      description: 'Delete the specified CIS line type',
      operationId: 'DeleteCisLineType',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an CIS line type',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), CisLineTypeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the CIS line type',
      operationId: 'GetTagFromCisLineType',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS line type tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the CIS line type',
      operationId: 'PutCisLineTypeTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert CIS line type tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the CIS line type',
      operationId: 'DeleteCisLineTypeTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete CIS line type tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), CisLineTypeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tags',
    describeRoute({
      description: 'Gets all the tags from the CIS line type',
      operationId: 'GetTagsFromCisLineType',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all tags from the CIS line type',
      tags: ['Tagging', 'CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), CisLineTypeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes',
    describeRoute({
      description: 'Get links to all CIS line types for the specified employer.',
      operationId: 'GetCisLineTypesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS line types from employer.',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/CisLineTypes',
    describeRoute({
      description: 'Create a new CIS line type object',
      operationId: 'PostCisLineTypeIntoEmployer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new CIS line type',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', CisLineTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tag/:TagId',
    describeRoute({
      description: 'Gets the CIS line type with the tag',
      operationId: 'GetCisLineTypesWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS line types with tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tags',
    describeRoute({
      description: 'Gets all the CIS line type tags',
      operationId: 'GetAllCisLineTypeTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all CIS line type tags',
      tags: ['Tagging', 'CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    describeRoute({
      description: 'Returns the specified CIS transaction',
      operationId: 'GetCisTransactionFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CisTransactionSchema) } },
          description: 'The cis transaction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get the CIS transaction',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), CisTransactionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    describeRoute({
      description: 'Deletes the specified CIS transaction',
      operationId: 'DeleteCisTransaction',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete the CIS transaction',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), CisTransactionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisTransactions',
    describeRoute({
      description: 'Get links for all CIS transactions for the specified employer',
      operationId: 'GetCisTransactionsFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all CIS transactions for the employer',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    describeRoute({
      description: 'Gets the DPS message',
      operationId: 'GetDpsMessageFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DpsMessageSchema) } },
          description: 'The dps message object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the DPS message',
      tags: ['DpsMessage'],
    }),
    validator('param', v.object({ EmployerId: v.string(), DpsMessageId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    describeRoute({
      description: 'Puts the DPS message',
      operationId: 'PutDpsMessage',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(DpsMessageSchema) } },
          description: 'The dps message object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Puts the DPS message',
      tags: ['DpsMessage'],
    }),
    validator('param', v.object({ EmployerId: v.string(), DpsMessageId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    describeRoute({
      description: 'Deletes the DPS message',
      operationId: 'DeleteDpsMessage',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes the DPS message',
      tags: ['DpsMessage'],
    }),
    validator('param', v.object({ EmployerId: v.string(), DpsMessageId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    describeRoute({
      description: 'Patches the specified DPS message with the supplied values',
      operationId: 'PatchDpsMessage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DpsMessageSchema) } },
          description: 'The dps message object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Patches the DPS message',
      tags: ['DpsMessage'],
    }),
    validator('param', v.object({ EmployerId: v.string(), DpsMessageId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/DpsMessages',
    describeRoute({
      description: 'Gets the DPS message links',
      operationId: 'GetDpsMessagesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the DPS messages',
      tags: ['DpsMessage'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/DpsMessages',
    describeRoute({
      description: 'Insert new DPS message',
      operationId: 'PostDpsMessage',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Posta the DPS message',
      tags: ['DpsMessage'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    describeRoute({
      description: 'Gets the specified employee from employer by employee code.',
      operationId: 'GetEmployeeFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployeeSchema) } },
          description: 'The employee object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employee from employer',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    describeRoute({
      description: 'Updates the existing specified employee object',
      operationId: 'PutEmployeeIntoEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployeeSchema) } },
          description: 'The employee object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Updates the Employee',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    describeRoute({
      description: 'Delete the specified employee',
      operationId: 'DeleteEmployee',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an Employee',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    describeRoute({
      description: 'Patches the specified employee with the supplied values',
      operationId: 'PatchEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployeeSchema) } },
          description: 'The employee object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Patches the employee',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    describeRoute({
      description: 'Gets the auto enrolment assessment from the specified employee',
      operationId: 'GetAEAssessmentFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AEAssessmentSchema) } },
          description: 'The a e assessment object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get the auto enrolment assessment',
      tags: ['AEAssessment', 'Employee'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), AEAssessmentId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    describeRoute({
      description:
        'Creates a new auto enrolment assessment for the employee. Used to insert historical assessments',
      operationId: 'PutNewAEAssessment',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AEAssessmentSchema) } },
          description: 'The a e assessment object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert new auto enrolment assessment',
      tags: ['AEAssessment'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), AEAssessmentId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', AEAssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    describeRoute({
      description:
        'Deletes an existing auto enrolment assessment for the employee. Used to remove historical assessments',
      operationId: 'DeleteAEAssessment',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete auto enrolment assessment',
      tags: ['AEAssessment'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), AEAssessmentId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    describeRoute({
      description: 'Gets all auto enrolment assessments from the specified employee',
      operationId: 'GetAEAssessmentsFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get the auto enrolment assessments',
      tags: ['AEAssessment', 'Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    describeRoute({
      description:
        'Creates a new auto enrolment assessment for the employee. Used to insert historical assessments',
      operationId: 'PostNewAEAssessment',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert new auto enrolment assessment',
      tags: ['AEAssessment'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', AEAssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentaries',
    describeRoute({
      description: 'Get links to all commentaries for the specified employee.',
      operationId: 'GetCommentariesFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get links to all commentaries for the specified employee',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentary/:CommentaryId',
    describeRoute({
      description: 'Gets the specified commentary report from the employee',
      operationId: 'GetCommentaryFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentarySchema) } },
          description: 'The commentary object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get commentary from employee',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), CommentaryId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/JournalLines',
    describeRoute({
      description: 'Get links to all journal lines for the specified employee',
      operationId: 'GetJournalLinesFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the journal Lines from the specified employee',
      tags: ['Journals'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    describeRoute({
      description: 'Returns the specified pay instruction from employee',
      operationId: 'GetPayInstructionFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayInstructionSchema) } },
          description: 'The pay instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the specified pay instruction from the employee',
      tags: ['PayInstruction'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    describeRoute({
      description: 'Updates the existing specified pay instruction object',
      operationId: 'PutPayInstruction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayInstructionSchema) } },
          description: 'The pay instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Update a Pay Instruction',
      tags: ['PayInstruction'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    describeRoute({
      description: 'Delete the specified pay instruction',
      operationId: 'DeletePayInstruction',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes a pay instruction',
      tags: ['PayInstruction'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    describeRoute({
      description: 'Patches the specified pay instruction with the supplied values',
      operationId: 'PatchPayInstruction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayInstructionSchema) } },
          description: 'The pay instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Sparse Update of a Pay Instruction',
      tags: ['PayInstruction'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the pay instruction',
      operationId: 'GetTagFromPayInstruction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pay instruction tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the pay instruction',
      operationId: 'PutPayInstructionTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert pay instruction tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the pay instruction',
      operationId: 'DeletePayInstructionTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete pay instruction tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tags',
    describeRoute({
      description: 'Gets all the tags from the pay instruction',
      operationId: 'GetTagsFromPayInstruction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all tags from the pay instruction',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayInstructionId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    describeRoute({
      description: 'Get links to all pay instructions for the specified employee',
      operationId: 'GetPayInstructionsFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pay instructions from the specified employee',
      tags: ['PayInstruction'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    describeRoute({
      description: 'Creates a new pay instruction object',
      operationId: 'PostPayInstruction',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Creates a new Pay Instruction',
      tags: ['PayInstruction'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tag/:TagId',
    describeRoute({
      description: 'Gets the pay instructions with the tag',
      operationId: 'GetPayInstructionsWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pay instructions with tag',
      tags: ['Tagging', 'PayInstruction'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tags',
    describeRoute({
      description: 'Gets all the pay instruction tags',
      operationId: 'GetAllPayInstructionTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all pay instruction tags',
      tags: ['Tagging', 'PayInstruction'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId',
    describeRoute({
      description: 'Returns the specified pay line from employee',
      operationId: 'GetPayLineFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayLineSchema) } },
          description: 'The pay line object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the specified pay line from the employee',
      tags: ['PayLine'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayLineId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the pay line',
      operationId: 'GetTagFromPayLine',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pay line tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the pay line',
      operationId: 'PutPayLineTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert pay line tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the pay line',
      operationId: 'DeletePayLineTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete pay line tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        PayLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tags',
    describeRoute({
      description: 'Gets all the tags from the pay line',
      operationId: 'GetTagsFromPayLine',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all tags from the pay line',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), PayLineId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines',
    describeRoute({
      description: 'Get links to all pay lines for the specified employee',
      operationId: 'GetPayLinesFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pay lines from the specified employee',
      tags: ['PayLine'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tag/:TagId',
    describeRoute({
      description: 'Gets the pay line with the tag',
      operationId: 'GetPayLinesWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pay lines with tag',
      tags: ['Tagging', 'PayLine'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tags',
    describeRoute({
      description: 'Gets all the pay line tags',
      operationId: 'GetAllPayLineTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all pay line tags',
      tags: ['Tagging', 'PayLine'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayRuns',
    describeRoute({
      description: 'Get links to all pay runs for the specified employee.',
      operationId: 'GetPayRunsFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pay runs from the employee',
      tags: ['PayRun', 'Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Get the employee revision matching the specified revision number',
      operationId: 'GetEmployeeRevisionByNumber',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployeeSchema) } },
          description: 'The employee object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the employee by revision number',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Deletes the specified employee revision for the matching revision number',
      operationId: 'DeleteEmployeeRevisionByNumber',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an Employee revision matching the specified revision number.',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber/Summary',
    describeRoute({
      description: 'Get the employee revision summary matching the specified revision number',
      operationId: 'GetEmployeeRevisionSummaryByNumber',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployeeSummarySchema) } },
          description: 'The employee summary object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the employee summary by revision number',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions',
    describeRoute({
      description: 'Gets links to all employee revisions',
      operationId: 'GetEmployeeRevisions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employee revisions',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions/Summary',
    describeRoute({
      description: 'Gets links to all employee revision summaries',
      operationId: 'GetEmployeeRevisionSummaries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employee revision summaries',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    describeRoute({
      description: 'Get the public visible employee secret object',
      operationId: 'GetEmployeeSecret',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployeeSecretSchema) } },
          description: 'The employee secret object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employee secret',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    describeRoute({
      description: 'Create / update an employee secret at the given resource location',
      operationId: 'PutEmployeeSecret',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(EmployeeSecretSchema) } },
          description: 'The employee secret object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new employee secret',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    describeRoute({
      description: 'Deletes an employee secret from the given resource location',
      operationId: 'DeleteEmployeeSecret',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes employee secret',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), SecretId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    describeRoute({
      description: 'Get all the employee secret links',
      operationId: 'GetEmployeeSecrets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employee secret links',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    describeRoute({
      description: 'Create new employee secret using auto generated resource location key',
      operationId: 'PostEmployeeSecret',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new employee secret',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Summary',
    describeRoute({
      description: 'Gets the specified employee summary data from employer by employee code.',
      operationId: 'GetEmployeeSummaryFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployeeSummarySchema) } },
          description: 'The employee summary object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employee summary from employer',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the employee',
      operationId: 'GetTagFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employee tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the employee',
      operationId: 'PutEmployeeTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert employee tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the employee',
      operationId: 'DeleteEmployeeTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete employee tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), EmployeeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId/:EffectiveDate',
    describeRoute({
      description: 'Gets the tag from the employee revision',
      operationId: 'GetTagFromEmployeeRevision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employee revision tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags',
    describeRoute({
      description: 'Gets all the tags from the employee',
      operationId: 'GetTagsFromEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employee tags',
      tags: ['Tagging'],
    }),
    validator('param', v.object({ EmployerId: v.string(), EmployeeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags/:EffectiveDate',
    describeRoute({
      description: 'Gets all the tags from the employee revision',
      operationId: 'GetTagsFromEmployeeRevision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employee revision tags',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    describeRoute({
      description: "Returns the employee's state at the specified effective date.",
      operationId: 'GetEmployeeByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployeeSchema) } },
          description: 'The employee object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employee by effective date.',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    describeRoute({
      description: 'Deletes the specified employee revision for the matching revision date',
      operationId: 'DeleteEmployeeRevision',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an Employee revision matching the specified revision date.',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate/Summary',
    describeRoute({
      description: 'Gets the employee summary for the specified effective date.',
      operationId: 'GetEmployeeSummaryByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployeeSummarySchema) } },
          description: 'The employee summary object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employee summary by effective date.',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EmployeeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees',
    describeRoute({
      description: 'Get links to all employees for the specified employer.',
      operationId: 'GetEmployeesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employees from employer.',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employees',
    describeRoute({
      description: 'Create a new employee object',
      operationId: 'PostEmployeeIntoEmployer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new Employee',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Summary',
    describeRoute({
      description: 'Get links to all employee summaries for the specified employer.',
      operationId: 'GetEmployeeSummariesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employee summaries from employer.',
      tags: ['Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Tag/:TagId',
    describeRoute({
      description: 'Gets the employees with the tag',
      operationId: 'GetEmployeesWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employees with tag',
      tags: ['Tagging', 'Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Tags',
    describeRoute({
      description: 'Gets all the employee tags',
      operationId: 'GetAllEmployeeTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employee tags',
      tags: ['Tagging', 'Employee'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate',
    describeRoute({
      description: 'Get links to all employees for the employer on specified effective date.',
      operationId: 'GetEmployeesByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employees from employer at a given effective date.',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate/Summary',
    describeRoute({
      description:
        'Get links to all employee summaries for the employer on specified effective date.',
      operationId: 'GetEmployeeSummariesByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employee summaries from employer at a given effective date.',
      tags: ['Employee'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    describeRoute({
      description: 'Gets the specified holiday scheme from employer.',
      operationId: 'GetHolidaySchemeFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HolidaySchemeSchema) } },
          description: 'The holiday scheme object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get holiday scheme from employer',
      tags: ['HolidayScheme'],
    }),
    validator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    describeRoute({
      description: 'Updates the existing specified holiday scheme object',
      operationId: 'PutHolidaySchemeIntoEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HolidaySchemeSchema) } },
          description: 'The holiday scheme object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Updates the holiday scheme',
      tags: ['HolidayScheme'],
    }),
    validator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    describeRoute({
      description: 'Delete the specified holiday scheme',
      operationId: 'DeleteHolidayScheme',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an holiday scheme',
      tags: ['HolidayScheme'],
    }),
    validator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    describeRoute({
      description: 'Patches the specified holiday scheme with the supplied values',
      operationId: 'PatchHolidayScheme',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HolidaySchemeSchema) } },
          description: 'The holiday scheme object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Patches the holiday scheme',
      tags: ['HolidayScheme'],
    }),
    validator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Get the holiday scheme revision matching the specified revision number',
      operationId: 'GetHolidaySchemeRevisionByNumber',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HolidaySchemeSchema) } },
          description: 'The holiday scheme object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the holiday scheme revision by revision number',
      tags: ['HolidayScheme'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Deletes the specified holiday scheme revision for the matching revision number',
      operationId: 'DeleteHolidaySchemeRevisionByNumber',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an HolidayScheme revision matching the specified revision number.',
      tags: ['HolidayScheme'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revisions',
    describeRoute({
      description: 'Gets links to all the holiday scheme revisions',
      operationId: 'GetHolidaySchemeRevisions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all holiday scheme revisions',
      tags: ['HolidayScheme'],
    }),
    validator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the holiday scheme',
      operationId: 'GetTagFromHolidayScheme',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get holiday scheme tag',
      tags: ['Tagging', 'HolidayScheme'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the holiday scheme',
      operationId: 'PutHolidaySchemeTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert holiday scheme tag',
      tags: ['Tagging', 'HolidayScheme'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the holiday scheme',
      operationId: 'DeleteHolidaySchemeTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete holiday scheme tag',
      tags: ['Tagging', 'HolidayScheme'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), HolidaySchemeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId/:EffectiveDate',
    describeRoute({
      description: 'Gets the tag from the holiday scheme revision',
      operationId: 'GetTagFromHolidaySchemeRevision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get holiday scheme revision tag',
      tags: ['Tagging', 'HolidayScheme'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags',
    describeRoute({
      description: 'Gets all the tags from the holiday scheme',
      operationId: 'GetTagsFromHolidayScheme',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all tags from the holiday scheme',
      tags: ['Tagging', 'HolidayScheme'],
    }),
    validator('param', v.object({ EmployerId: v.string(), HolidaySchemeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags/:EffectiveDate',
    describeRoute({
      description: 'Gets all the tags from the holiday scheme revision',
      operationId: 'GetTagsFromHolidaySchemeRevision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all holiday scheme revision tags',
      tags: ['Tagging', 'HolidayScheme'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    describeRoute({
      description: "Returns the holiday scheme's state at the specified effective date.",
      operationId: 'GetHolidaySchemeByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HolidaySchemeSchema) } },
          description: 'The holiday scheme object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get holiday scheme by effective date.',
      tags: ['HolidayScheme'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    describeRoute({
      description: 'Deletes the specified holiday scheme revision for the matching revision date',
      operationId: 'DeleteHolidaySchemeRevision',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an holiday scheme revision matching the specified revision date.',
      tags: ['HolidayScheme'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        HolidaySchemeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes',
    describeRoute({
      description: 'Get links to all holiday schemes for the specified employer.',
      operationId: 'GetHolidaySchemesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get holiday schemes from employer.',
      tags: ['HolidayScheme'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/HolidaySchemes',
    describeRoute({
      description: 'Create a new holiday scheme object',
      operationId: 'PostHolidaySchemeIntoEmployer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new holiday scheme',
      tags: ['HolidayScheme'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tag/:TagId',
    describeRoute({
      description: 'Gets the holiday scheme with the tag',
      operationId: 'GetHolidaySchemesWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get holiday schemes with tag',
      tags: ['Tagging', 'HolidayScheme'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tags',
    describeRoute({
      description: 'Gets all the holiday scheme tags',
      operationId: 'GetAllHolidaySchemeTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all holiday scheme tags',
      tags: ['Tagging', 'HolidayScheme'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/:EffectiveDate',
    describeRoute({
      description: 'Get links to all holiday schemes for the employer on specified effective date.',
      operationId: 'GetHolidaySchemesByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get holiday schemes from employer at a given effective date.',
      tags: ['HolidayScheme'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    describeRoute({
      description: 'Returns the specified journal instruction from employer',
      operationId: 'GetJournalInstructionFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JournalInstructionSchema) } },
          description: 'The journal instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the specified journal instruction from the employer',
      tags: ['Journals'],
    }),
    validator('param', v.object({ EmployerId: v.string(), JournalInstructionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    describeRoute({
      description: 'Updates the existing specified Journal instruction object',
      operationId: 'PutJournalInstruction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JournalInstructionSchema) } },
          description: 'The journal instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Update a Journal Instruction',
      tags: ['Journals'],
    }),
    validator('param', v.object({ EmployerId: v.string(), JournalInstructionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    describeRoute({
      description: 'Delete the specified Journal instruction',
      operationId: 'DeleteJournalInstruction',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes a Journal instruction',
      tags: ['Journals'],
    }),
    validator('param', v.object({ EmployerId: v.string(), JournalInstructionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalInstructions',
    describeRoute({
      description: 'Get links to all journal instructions for the specified employer',
      operationId: 'GetJournalInstructionsFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the Journal instructions from the specified employer',
      tags: ['Journals'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/JournalInstructions',
    describeRoute({
      description: 'Creates a new Journal instruction object',
      operationId: 'PostJournalInstruction',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Creates a new Journal Instruction',
      tags: ['Journals'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId',
    describeRoute({
      description: 'Returns the specified journal Line from employer',
      operationId: 'GetJournalLineFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JournalLineSchema) } },
          description: 'The journal line object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the specified journal Line from the employer',
      tags: ['Journals'],
    }),
    validator('param', v.object({ EmployerId: v.string(), JournalLineId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    describeRoute({
      description: 'Gets a tag from the journal line',
      operationId: 'GetTagFromJournalLine',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get journal line tag',
      tags: ['Tagging', 'JournalLine'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a tag on the journal line',
      operationId: 'PutJournalLineTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert journal line tag',
      tags: ['Tagging', 'JournalLine'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the journal line',
      operationId: 'DeleteJournalLineTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete journal line tag',
      tags: ['Tagging', 'JournalLine'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), JournalLineId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tags',
    describeRoute({
      description: 'Gets all tags from the journal line',
      operationId: 'GetTagsFromJournalLine',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get tags from journal line',
      tags: ['Tagging', 'JournalLine'],
    }),
    validator('param', v.object({ EmployerId: v.string(), JournalLineId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines',
    describeRoute({
      description: 'Get links to all journal Lines for the specified employer',
      operationId: 'GetJournalLinesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the Journal Lines from the specified employer',
      tags: ['Journals'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tag/:TagId',
    describeRoute({
      description: 'Gets the journal lines with the specified tag',
      operationId: 'GetAllJournalLinesWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get links to tagged journal lines',
      tags: ['Tagging', 'JournalLine'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tags',
    describeRoute({
      description: 'Gets all the journal line tags',
      operationId: 'GetAllJournalLineTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all journal line tags',
      tags: ['Tagging', 'JournalLine'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    describeRoute({
      description: 'Gets the nominal code',
      operationId: 'GetNominalCodeFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NominalCodeSchema) } },
          description: 'The nominal code object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the nominal code',
      tags: ['NominalCode'],
    }),
    validator('param', v.object({ EmployerId: v.string(), NominalCodeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    describeRoute({
      description: 'Inserts a new nominal code at the specified resource location',
      operationId: 'PutNominalCode',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NominalCodeSchema) } },
          description: 'The nominal code object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert nominal code',
      tags: ['NominalCode'],
    }),
    validator('param', v.object({ EmployerId: v.string(), NominalCodeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', NominalCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    describeRoute({
      description: 'Deletes the nominal code',
      operationId: 'DeleteNominalCode',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes the nominal codes',
      tags: ['NominalCode'],
    }),
    validator('param', v.object({ EmployerId: v.string(), NominalCodeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId/PayCodes',
    describeRoute({
      description: 'Get the pay codes that share the specified nominal code',
      operationId: 'GetPayCodesFromNominalCode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pay codes by nominal code',
      tags: ['PayCode'],
    }),
    validator('param', v.object({ EmployerId: v.string(), NominalCodeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCodes',
    describeRoute({
      description: 'Gets the nominal code links',
      operationId: 'GetNominalCodesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the nominal codes',
      tags: ['NominalCode'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/NominalCodes',
    describeRoute({
      description: 'Inserts a new nominal code',
      operationId: 'PostNominalCode',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert nominal code',
      tags: ['NominalCode'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', NominalCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    describeRoute({
      description: 'Returns the specified pay code from the employer',
      operationId: 'GetPayCodeFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayCodeSchema) } },
          description: 'The pay code object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the specified pay code from the employer',
      tags: ['PayCode'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    describeRoute({
      description: 'Updates the existing specified pay code object',
      operationId: 'PutPayCode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayCodeSchema) } },
          description: 'The pay code object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Updates a pay code',
      tags: ['PayCode'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    describeRoute({
      description: 'Delete the specified pay code',
      operationId: 'DeletePayCode',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes a pay code',
      tags: ['PayCode'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    describeRoute({
      description: 'Patches the specified pay code object with the supplied values',
      operationId: 'PatchPayCode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayCodeSchema) } },
          description: 'The pay code object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Patches the pay code',
      tags: ['PayCode'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Get the pay code revision matching the specified revision number',
      operationId: 'GetPayCodeRevisionByNumber',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayCodeSchema) } },
          description: 'The pay code object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pay code by revision number',
      tags: ['PayCode'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayCodeId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Deletes the specified pay code revision for the matching revision number',
      operationId: 'DeletePayCodeRevisionByNumber',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an PayCode revision matching the specified revision number.',
      tags: ['PayCode'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayCodeId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revisions',
    describeRoute({
      description: 'Returns links to all revisions of the pay code',
      operationId: 'GetPayCodeRevisions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all revisions of the Pay Code',
      tags: ['PayCode'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the pay code',
      operationId: 'GetTagFromPayCode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pay code tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the pay code',
      operationId: 'PutPayCodeTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert pay code tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the pay code',
      operationId: 'DeletePayCodeTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete pay code tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayCodeId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tags',
    describeRoute({
      description: 'Gets all the tags from the pay code',
      operationId: 'GetTagsFromPayCode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all pay code tags',
      tags: ['Tagging'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayCodeId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    describeRoute({
      description: 'Gets the pay code revision for the specified effective date',
      operationId: 'GetPayCodeByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayCodeSchema) } },
          description: 'The pay code object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets pay code for specified date',
      tags: ['PayCode'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayCodeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    describeRoute({
      description: 'Delete the pay code revision for the specified date',
      operationId: 'DeletePayCodeRevision',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes a pay code revision',
      tags: ['PayCode'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayCodeId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes',
    describeRoute({
      description: 'Get links to all the pay codes for the specified employer',
      operationId: 'GetPayCodesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pay codes from the employer',
      tags: ['PayCode'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/PayCodes',
    describeRoute({
      description: 'Create a new pay code object',
      operationId: 'PostPayCode',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new pay code',
      tags: ['PayCode'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tag/:TagId',
    describeRoute({
      description: 'Gets the pay codes with the tag',
      operationId: 'GetPayCodesWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pay codes with tag',
      tags: ['Tagging', 'PayCode'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tags',
    describeRoute({
      description: 'Gets all the pay code tags',
      operationId: 'GetAllPayCodeTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all pay code tags',
      tags: ['Tagging', 'PayCode'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/:EffectiveDate',
    describeRoute({
      description: 'Gets the effective pay code revision for the specified date',
      operationId: 'GetPayCodesByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets all pay codes for specified date',
      tags: ['PayCode'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    describeRoute({
      description: 'Returns the specified pay schedule object from employer',
      operationId: 'GetPayScheduleFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayScheduleSchema) } },
          description: 'The pay schedule object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the specified pay schedule from the employer',
      tags: ['PaySchedule'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    describeRoute({
      description: 'Updates the existing specified pay schedule object',
      operationId: 'PutPaySchedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayScheduleSchema) } },
          description: 'The pay schedule object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Updates a pay schedule',
      tags: ['PaySchedule'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PayScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    describeRoute({
      description: 'Delete the specified pay schedule',
      operationId: 'DeletePaySchedule',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes a pay schedule',
      tags: ['PaySchedule'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees',
    describeRoute({
      description:
        'Gets links to all employee revisions that have ever existed in the specified pay schedule.',
      operationId: 'GetEmployeesFromPaySchedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employees revisions from a pay schedule.',
      tags: ['Employee', 'PaySchedule'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees/:EffectiveDate',
    describeRoute({
      description:
        'Gets links to all employee revisions in the specified pay schedule for the given effective date.',
      operationId: 'GetEmployeesFromPayScheduleOnEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employees from a pay schedule on effective date.',
      tags: ['Employee', 'PaySchedule'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    describeRoute({
      description: 'Returns the pay run from the pay schedule',
      operationId: 'GetPayRunFromPaySchedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayRunSchema) } },
          description: 'The pay run object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pay run from the pay schedule',
      tags: ['PayRun', 'PaySchedule'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    describeRoute({
      description: 'Delete the specified pay run',
      operationId: 'DeletePayRun',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes a pay run',
      tags: ['PayRun'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/AEAssessments',
    describeRoute({
      description: 'Gets all auto enrolment assessments from the specified pay run',
      operationId: 'GetAEAssessmentsFromPayRun',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get the auto enrolment assessments',
      tags: ['AEAssessment', 'PayRun'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Commentaries',
    describeRoute({
      description: 'Get links to all commentaries for the specified pay run.',
      operationId: 'GetCommentariesFromPayRun',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get links to all commentaries for the specified pay run',
      tags: ['PayRun'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId',
    describeRoute({
      description: 'Delete pay run results for a single employee',
      operationId: 'DeletePayRunEmployee',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes a pay run employee',
      tags: ['PayRun'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        EmployeeId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId/Commentary',
    describeRoute({
      description: 'Get commentary from payrun by specified employee.',
      operationId: 'GetCommentaryFromPayRunByEmployee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommentarySchema) } },
          description: 'The commentary object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get commentary from payrun by specified employee.',
      tags: ['Employee', 'PayRun'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        EmployeeId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employees',
    describeRoute({
      description: 'Gets links to all employees included in the specified pay run.',
      operationId: 'GetEmployeesFromPayRun',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employees from the pay run',
      tags: ['Employee', 'PayRun'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/JournalLines',
    describeRoute({
      description: 'Get links to all journal lines for the specified pay run',
      operationId: 'GetJournalLinesFromPayRun',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the journal Lines from the specified pay run',
      tags: ['Journals'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/PayLines',
    describeRoute({
      description: 'Get links to all pay lines for the specified pay run',
      operationId: 'GetPayLinesFromPayRun',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pay lines from the specified pay run',
      tags: ['PayLine'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/ReportLines',
    describeRoute({
      description: 'Returns all report lines associated with the specified pay run',
      operationId: 'GetReportLinesFromPayRun',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the report lines from the specified pay run',
      tags: ['ReportLine', 'PayRun'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the pay run',
      operationId: 'GetTagFromPayRun',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pay run tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the pay run',
      operationId: 'PutPayRunTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert pay run tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the pay run',
      operationId: 'DeletePayRunTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete pay run tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        PayScheduleId: v.string(),
        PayRunId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tags',
    describeRoute({
      description: 'Gets all the tags from the pay run',
      operationId: 'GetTagsFromPayRun',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all pay run tags',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), PayRunId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns',
    describeRoute({
      description: 'Get links to all pay runs for the specified pay schedule',
      operationId: 'GetPayRunsFromPaySchedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pay runs from the pay schedule',
      tags: ['PayRun', 'PaySchedule'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tag/:TagId',
    describeRoute({
      description: 'Gets the pay runs with the tag',
      operationId: 'GetPayRunsWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pay runs with tag',
      tags: ['Tagging', 'PayRun'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tags',
    describeRoute({
      description: 'Gets all the pay run tags',
      operationId: 'GetAllPayRunTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all pay run tags',
      tags: ['Tagging', 'PayRun'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the pay schedule',
      operationId: 'GetTagFromPaySchedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pay schedule tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the pay schedule',
      operationId: 'PutPayScheduleTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert pay schedule tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the pay schedule',
      operationId: 'DeletePayScheduleTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete pay schedule tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PayScheduleId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tags',
    describeRoute({
      description: 'Gets all the tags from the pay schedule',
      operationId: 'GetTagsFromPaySchedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all pay schedule tags',
      tags: ['Tagging'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PayScheduleId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules',
    describeRoute({
      description: 'Get links to all pay schedules for the specified employer',
      operationId: 'GetPaySchedulesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pay schedule from the specified employer',
      tags: ['PaySchedule'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/PaySchedules',
    describeRoute({
      description: 'Create a new pay schedule object',
      operationId: 'PostPaySchedule',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new pay schedule',
      tags: ['PaySchedule'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PayScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tag/:TagId',
    describeRoute({
      description: 'Gets the pay schedules with the tag',
      operationId: 'GetPaySchedulesWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pay schedule with tag',
      tags: ['Tagging', 'PaySchedule'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tags',
    describeRoute({
      description: 'Gets all the pay schedule tags',
      operationId: 'GetAllPayScheduleTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all pay schedule tags',
      tags: ['Tagging', 'PaySchedule'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId',
    describeRoute({
      description: 'Gets the specified pension from employer by pension code.',
      operationId: 'GetPensionFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PensionSchema) } },
          description: 'The pension object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pension from employer',
      tags: ['Pension'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PensionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Pension/:PensionId',
    describeRoute({
      description: 'Updates existing or inserts the specified pension object',
      operationId: 'PutPensionIntoEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PensionSchema) } },
          description: 'The pension object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Updates the Pension',
      tags: ['Pension'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PensionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId',
    describeRoute({
      description: 'Delete the specified ppension',
      operationId: 'DeletePension',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete a Pension',
      tags: ['Pension'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PensionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Pension/:PensionId',
    describeRoute({
      description: 'Patches the specified pension with the supplied values',
      operationId: 'PatchPension',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PensionSchema) } },
          description: 'The pension object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Patches the pension',
      tags: ['Pension'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PensionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Get the pension revision matching the specified revision number',
      operationId: 'GetPensionRevisionByNumber',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PensionSchema) } },
          description: 'The pension object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the pension by revision number',
      tags: ['Pension'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PensionId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Deletes the specified pension revision for the matching revision number',
      operationId: 'DeletePensionRevisionByNumber',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an Pension revision matching the specified revision number.',
      tags: ['Pension'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), PensionId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revisions',
    describeRoute({
      description: 'Returns links to all revisions of the pension',
      operationId: 'GetPensionRevisions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all pension revisions',
      tags: ['Pension'],
    }),
    validator('param', v.object({ EmployerId: v.string(), PensionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    describeRoute({
      description: "Returns the penion's state at the specified effective date.",
      operationId: 'GetPensionByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PensionSchema) } },
          description: 'The pension object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pension by effective date.',
      tags: ['Pension'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        PensionId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    describeRoute({
      description: 'Deletes the specified pension revision for the matching revision date',
      operationId: 'DeletePensionRevision',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an Pension revision matching the specified revision date.',
      tags: ['Pension'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        PensionId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pensions',
    describeRoute({
      description: 'Get links to all pensions for the specified employer.',
      operationId: 'GetPensionsFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pensions from employer.',
      tags: ['Pension'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Pensions',
    describeRoute({
      description: 'Create a new pension object',
      operationId: 'PostPensionIntoEmployer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new Pension',
      tags: ['Pension'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pensions/:EffectiveDate',
    describeRoute({
      description: 'Get links to all pensions for the employer on specified effective date.',
      operationId: 'GetPensionsByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get pensions from employer at a given effective date.',
      tags: ['Pension'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportLine/:ReportLineId',
    describeRoute({
      description: 'Returns the specified pay line from employee',
      operationId: 'GetReportLineFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportLineSchema) } },
          description: 'The report line object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the specified report line from the employer',
      tags: ['ReportLine'],
    }),
    validator('param', v.object({ EmployerId: v.string(), ReportLineId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportLines',
    describeRoute({
      description: 'Get links to all report lines for the specified employee',
      operationId: 'GetReportLinesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the report lines from the specified employer',
      tags: ['ReportLine'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    describeRoute({
      description: 'Returns the specified pay instruction from employee',
      operationId: 'GetReportingInstructionFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportingInstructionSchema) } },
          description: 'The reporting instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the specified reporting instruction from the employer',
      tags: ['ReportLineInstruction'],
    }),
    validator('param', v.object({ EmployerId: v.string(), ReportingInstructionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    describeRoute({
      description: 'Updates the existing specified reporting instruction object',
      operationId: 'PutReportingInstruction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReportingInstructionSchema) } },
          description: 'The reporting instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Update a reporting Instruction',
      tags: ['ReportLineInstruction'],
    }),
    validator('param', v.object({ EmployerId: v.string(), ReportingInstructionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', ReportingInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    describeRoute({
      description: 'Delete the specified reporting instruction',
      operationId: 'DeleteReportingInstruction',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes a reporting instruction',
      tags: ['ReportLineInstruction'],
    }),
    validator('param', v.object({ EmployerId: v.string(), ReportingInstructionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportingInstructions',
    describeRoute({
      description: 'Get links to all pay instructions for the specified employee',
      operationId: 'GetReportingInstructionsFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the reporting instructions from the specified employer',
      tags: ['ReportLineInstruction'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/ReportingInstructions',
    describeRoute({
      description: 'Creates a new reporting instruction object',
      operationId: 'PostReportingInstruction',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Creates a new Reporting Instruction',
      tags: ['ReportLineInstruction'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', ReportingInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Get the employer revision matching the specified revision number',
      operationId: 'GetEmployerRevisionByNumber',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployerSchema) } },
          description: 'The employer object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the employer by revision number',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string(), RevisionNumber: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Deletes the specified employer revision for the matching revision number',
      operationId: 'DeleteEmployerRevisionByNumber',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an Employer revision matching the specified revision number.',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string(), RevisionNumber: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber/Summary',
    describeRoute({
      description: 'Get the employer revision summary matching the specified revision number',
      operationId: 'GetEmployerRevisionSummaryByNumber',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployerSummarySchema) } },
          description: 'The employer summary object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the employer summary by revision number',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string(), RevisionNumber: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revisions',
    describeRoute({
      description: 'Gets links to all the employer revisions',
      operationId: 'GetEmployerRevisions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the employer revisions',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revisions/Summary',
    describeRoute({
      description: 'Gets links to all employer revision summaries',
      operationId: 'GetEmployerRevisionSummaries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employer revision summaries',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    describeRoute({
      description: 'Returns the specified RTI transaction',
      operationId: 'GetRtiTransactionFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RtiTransactionBaseSchema) } },
          description: 'The rti transaction base object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get the RTI transaction',
      tags: ['RTI'],
    }),
    validator('param', v.object({ EmployerId: v.string(), RtiTransactionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    describeRoute({
      description: 'Deletes the specified RTI transaction',
      operationId: 'DeleteRtiTransaction',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete the RTI transaction',
      tags: ['RTI'],
    }),
    validator('param', v.object({ EmployerId: v.string(), RtiTransactionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Summary',
    describeRoute({
      description: 'Returns the specified RTI transaction summary data excluding some poroperties',
      operationId: 'GetRtiTransactionSummaryFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RtiTransactionBaseSchema) } },
          description: 'The rti transaction base object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get the RTI transaction summary',
      tags: ['RTI'],
    }),
    validator('param', v.object({ EmployerId: v.string(), RtiTransactionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the RTI transaction',
      operationId: 'GetTagFromRtiTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get RTI transaction tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the RTI transaction',
      operationId: 'PutRtiTransactionTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert RTI transaction tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the RTI transaction',
      operationId: 'DeleteRtiTransactionTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete RTI transaction tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), RtiTransactionId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tags',
    describeRoute({
      description: 'Gets all the tags from the RTI transaction',
      operationId: 'GetTagsFromRtiTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all tags from RTI transaction',
      tags: ['Tagging'],
    }),
    validator('param', v.object({ EmployerId: v.string(), RtiTransactionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions',
    describeRoute({
      description: 'Get links for all RTI transactions for the specified employer',
      operationId: 'GetRtiTransactionsFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all RTI transactions for the employer',
      tags: ['RTI'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Summary',
    describeRoute({
      description: 'Get links for all RTI transaction summaries for the specified employer',
      operationId: 'GetRtiTransactionSummariesFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all RTI transaction summaries for the employer',
      tags: ['RTI'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tag/:TagId',
    describeRoute({
      description: 'Gets the RTI transactions with the tag',
      operationId: 'GetRtiTransactionsWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get RTI transactions with tag',
      tags: ['Tagging', 'RTI'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tags',
    describeRoute({
      description: 'Gets all the RTI transaction tags',
      operationId: 'GetAllRtiTransactionTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all RTI transaction tags',
      tags: ['Tagging', 'RTI'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Secret/:SecretId',
    describeRoute({
      description: 'Get the public visible employer secret object',
      operationId: 'GetEmployerSecret',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployerSecretSchema) } },
          description: 'The employer secret object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employer secret',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SecretId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Secret/:SecretId',
    describeRoute({
      description: 'Create / update an employer secret at the given resource location',
      operationId: 'PutEmployerSecret',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(EmployerSecretSchema) } },
          description: 'The employer secret object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new employer secret',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SecretId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Secret/:SecretId',
    describeRoute({
      description: 'Deletes an employer secret from the given resource location',
      operationId: 'DeleteEmployerSecret',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes employer secret',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SecretId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Secrets',
    describeRoute({
      description: 'Get all the employer secret links',
      operationId: 'GetEmployerSecrets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employer secret links',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Secrets',
    describeRoute({
      description: 'Create new employer secret using auto generated resource location key',
      operationId: 'PostEmployerSecret',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new employer secret',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    describeRoute({
      description: 'Gets the specified sub contractor from employer.',
      operationId: 'GetSubContractorFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubContractorSchema) } },
          description: 'The sub contractor object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get sub contractor from employer',
      tags: ['SubContractor'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    describeRoute({
      description: 'Updates the existing specified sub contractor object',
      operationId: 'PutSubContractorIntoEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubContractorSchema) } },
          description: 'The sub contractor object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Updates the sub contractor',
      tags: ['SubContractor'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    describeRoute({
      description: 'Delete the specified sub contractor',
      operationId: 'DeleteSubContractor',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an sub contractor',
      tags: ['SubContractor'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    describeRoute({
      description: 'Patches the specified sub contractor with the supplied values',
      operationId: 'PatchSubContractor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubContractorSchema) } },
          description: 'The sub contractor object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Patches the sub contractor',
      tags: ['SubContractor'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    describeRoute({
      description: 'Gets the specified CIS instruction from sub contractor.',
      operationId: 'GetCisInstructionFromSubContractor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CisInstructionSchema) } },
          description: 'The cis instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS instruction from sub contractor',
      tags: ['CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    describeRoute({
      description: 'Insert or update existing CIS instruction object',
      operationId: 'PutCisInstructionIntoSubContractor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CisInstructionSchema) } },
          description: 'The cis instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Updates the CIS instruction',
      tags: ['CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', CisInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    describeRoute({
      description: 'Delete the specified CIS instruction',
      operationId: 'DeleteCisInstruction',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete a CIS instruction',
      tags: ['CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    describeRoute({
      description: 'Update an existing CIS instruction object',
      operationId: 'PatchCisInstruction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CisInstructionSchema) } },
          description: 'The cis instruction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Patches the CIS instruction',
      tags: ['CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the CIS instruction',
      operationId: 'GetTagFromCisInstruction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS instruction tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the CIS instruction',
      operationId: 'PutCisInstructionTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert CIS instruction tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the CIS instruction',
      operationId: 'DeleteCisInstructionTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete CIS instruction tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tags',
    describeRoute({
      description: 'Gets all the tags from the CIS instruction',
      operationId: 'GetTagsFromCisInstruction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all tags from the CIS instruction',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisInstructionId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    describeRoute({
      description: 'Get links to all CIS instructions for the specified sub contractor.',
      operationId: 'GetCisInstructionsFromSubContractor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS instructions from sub contractor.',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    describeRoute({
      description: 'Create a new CIS instruction object',
      operationId: 'PostCisInstructionIntoSubContractor',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new CIS instruction',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', CisInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tag/:TagId',
    describeRoute({
      description: 'Gets the CIS instruction with the tag',
      operationId: 'GetCisInstructionsWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS instructions with tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tags',
    describeRoute({
      description: 'Gets all the CIS instruction tags',
      operationId: 'GetAllCisInstructionTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all CIS instruction tags',
      tags: ['Tagging', 'CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    describeRoute({
      description: 'Gets the specified CIS line from sub contractor.',
      operationId: 'GetCisLineFromSubContractor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CisLineSchema) } },
          description: 'The cis line object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS line from sub contractor',
      tags: ['CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    describeRoute({
      description: 'Delete the specified CIS line',
      operationId: 'DeleteCisLine',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete a CIS line',
      tags: ['CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the CIS line',
      operationId: 'GetTagFromCisLine',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS line tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the CIS line',
      operationId: 'PutCisLineTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert CIS line tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the CIS line',
      operationId: 'DeleteCisLineTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete CIS line tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        CisLineId: v.string(),
        TagId: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tags',
    describeRoute({
      description: 'Gets all the tags from the CIS line',
      operationId: 'GetTagsFromCisLine',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all tags from the CIS line',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), CisLineId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines',
    describeRoute({
      description: 'Get links to all CIS lines for the specified sub contractor.',
      operationId: 'GetCisLinesFromSubContractor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS lines from sub contractor.',
      tags: ['CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tag/:TagId',
    describeRoute({
      description: 'Gets the CIS line with the tag',
      operationId: 'GetCisLinesWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get CIS lines with tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tags',
    describeRoute({
      description: 'Gets all the CIS line tags',
      operationId: 'GetAllCisLineTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all CIS line tags',
      tags: ['Tagging', 'CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/JournalLines',
    describeRoute({
      description: 'Get links to all journal lines for the specified sub contractor',
      operationId: 'GetJournalLinesFromSubContractor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the journal Lines from the specified sub contractor',
      tags: ['Journals'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Get the sub contractor revision matching the specified revision number',
      operationId: 'GetSubContractorRevisionByNumber',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubContractorSchema) } },
          description: 'The sub contractor object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the sub contractor by revision number',
      tags: ['SubContractor'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    describeRoute({
      description: 'Deletes the specified sub contractor revision for the matching revision number',
      operationId: 'DeleteSubContractorRevisionByNumber',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an SubContractor revision matching the specified revision number.',
      tags: ['SubContractor'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), RevisionNumber: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revisions',
    describeRoute({
      description: 'Gets links to all the sub contractor revisions',
      operationId: 'GetSubContractorRevisions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all sub contractor revisions',
      tags: ['SubContractor'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the sub contractor',
      operationId: 'GetTagFromSubContractor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get sub contractor tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the sub contractor',
      operationId: 'PutSubContractorTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert sub contractor tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the sub contractor',
      operationId: 'DeleteSubContractorTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete sub contractor tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), SubContractorId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId/:EffectiveDate',
    describeRoute({
      description: 'Gets the tag from the sub contractor revision',
      operationId: 'GetTagFromSubContractorRevision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get sub contractor revision tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags',
    describeRoute({
      description: 'Gets all the tags from the sub contractor',
      operationId: 'GetTagsFromSubContractor',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all tags from the sub contractor',
      tags: ['Tagging', 'CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), SubContractorId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags/:EffectiveDate',
    describeRoute({
      description: 'Gets all the tags from the sub contractor revision',
      operationId: 'GetTagsFromSubContractorRevision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all sub contractor revision tags',
      tags: ['Tagging', 'CIS'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    describeRoute({
      description: "Returns the sub contractor's state at the specified effective date.",
      operationId: 'GetSubContractorByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubContractorSchema) } },
          description: 'The sub contractor object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get sub contractor by effective date.',
      tags: ['SubContractor'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    describeRoute({
      description: 'Deletes the specified sub contractor revision for the matching revision date',
      operationId: 'DeleteSubContractorRevision',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an sub contractor revision matching the specified revision date.',
      tags: ['SubContractor'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        SubContractorId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors',
    describeRoute({
      description: 'Get links to all sub contractors for the specified employer.',
      operationId: 'GetSubContractorsFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get sub contractors from employer.',
      tags: ['SubContractor'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/SubContractors',
    describeRoute({
      description: 'Create a new sub contractor object',
      operationId: 'PostSubContractorIntoEmployer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new sub contractor',
      tags: ['SubContractor'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tag/:TagId',
    describeRoute({
      description: 'Gets the sub contractor with the tag',
      operationId: 'GetSubContractorsWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get sub contractors with tag',
      tags: ['Tagging', 'CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tags',
    describeRoute({
      description: 'Gets all the sub contractor tags',
      operationId: 'GetAllSubContractorTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all sub contractor tags',
      tags: ['Tagging', 'CIS'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/:EffectiveDate',
    describeRoute({
      description: 'Get links to all sub contractors for the employer on specified effective date.',
      operationId: 'GetSubContractorsByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get sub contractors from employer at a given effective date.',
      tags: ['SubContractor'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Summary',
    describeRoute({
      description: 'Gets the specified employer summary data.',
      operationId: 'GetEmployerSummary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployerSummarySchema) } },
          description: 'The employer summary object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employer summary',
      tags: ['Employer'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId',
    describeRoute({
      description: 'Gets the tag from the employer',
      operationId: 'GetTagFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employer tag',
      tags: ['Tagging'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a new tag on the employer',
      operationId: 'PutEmployerTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Insert employer tag',
      tags: ['Tagging'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the employer',
      operationId: 'DeleteEmployerTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete employer tag',
      tags: ['Tagging'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId/:EffectiveDate',
    describeRoute({
      description: 'Gets the tag from the employer revision',
      operationId: 'GetTagFromEmployerRevision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employer revision tag',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        TagId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tags',
    describeRoute({
      description: 'Gets all the tags from the employer',
      operationId: 'GetTagsFromEmployer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employer tags',
      tags: ['Tagging'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tags/:EffectiveDate',
    describeRoute({
      description: 'Gets all the tags from the employer revision',
      operationId: 'GetTagsFromEmployerRevision',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all employer revision tags',
      tags: ['Tagging'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    describeRoute({
      description: 'Get a third party transaction',
      operationId: 'GetThirdPartyTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ThirdPartyTransactionSchema) } },
          description: 'The third party transaction object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get a third party transaction',
      tags: ['ThirdPartyTransmission'],
    }),
    validator('param', v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    describeRoute({
      description: 'Deletes a third party transaction record from the given resource location',
      operationId: 'DeleteThirdPartyTransaction',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete third party transaction',
      tags: ['ThirdPartyTransmission'],
    }),
    validator('param', v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    describeRoute({
      description: 'Gets a tag from the third party transaction',
      operationId: 'GetTagFromThirdPartyTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get third party transaction tag',
      tags: ['Tagging', 'ThirdPartyTransaction'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    describeRoute({
      description: 'Inserts a tag on the third party transaction',
      operationId: 'PutThirdPartyTransactionTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagSchema) } },
          description: 'The tag object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'insert third party transaction tag',
      tags: ['Tagging', 'ThirdPartyTransaction'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    describeRoute({
      description: 'Deletes a tag from the third party transaction',
      operationId: 'DeleteThirdPartyTransactionTag',
      responses: {
        '200': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete third party transaction tag',
      tags: ['Tagging', 'ThirdPartyTransaction'],
    }),
    validator(
      'param',
      v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string(), TagId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tags',
    describeRoute({
      description: 'Gets all tags from the third party transaction',
      operationId: 'GetTagsFromThirdPartyTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get tags from third party transaction',
      tags: ['Tagging', 'ThirdPartyTransaction'],
    }),
    validator('param', v.object({ EmployerId: v.string(), ThirdPartyTransactionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions',
    describeRoute({
      description: 'Get all third party transaction links',
      operationId: 'GetThirdPartyTransactions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all third party transaction links',
      tags: ['ThirdPartyTransmission'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tag/:TagId',
    describeRoute({
      description: 'Gets the third party transactions with the specified tag',
      operationId: 'GetAllThirdPartyTransactionsWithTag',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get links to tagged third party transactions',
      tags: ['Tagging', 'ThirdPartyTransaction'],
    }),
    validator('param', v.object({ EmployerId: v.string(), TagId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tags',
    describeRoute({
      description: 'Gets all the third party transaction tags',
      operationId: 'GetAllThirdPartyTransactionTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get all third party transaction tags',
      tags: ['Tagging', 'ThirdPartyTransaction'],
    }),
    validator('param', v.object({ EmployerId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate',
    describeRoute({
      description: "Returns the employer's state at the specified effective date.",
      operationId: 'GetEmployerByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployerSchema) } },
          description: 'The employer object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Gets the employer at the specified effective',
      tags: ['Employer'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/:EffectiveDate',
    describeRoute({
      description: 'Deletes the specified employer revision for the matching revision date',
      operationId: 'DeleteEmployerRevision',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Delete an Employer revision matching the specified revision date.',
      tags: ['Employer'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate/Summary',
    describeRoute({
      description: 'Gets the employer summary for the specified effective date.',
      operationId: 'GetEmployerSummaryByEffectiveDate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmployerSummarySchema) } },
          description: 'The employer summary object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get employer summary by effective date.',
      tags: ['Employer'],
    }),
    validator(
      'param',
      v.object({
        EmployerId: v.string(),
        EffectiveDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
