import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MenusResponse, SpaceMenusResponse, SpaceMenusAllResponse } from '../components'

export const hubHandler = new Hono()
  .get(
    '/hub/business-groups/:Id/menus',
    describeRoute({
      description:
        'Returns predefined folders and workbooks of the Hub for all the spaces of the business group',
      responses: { '200': SpaceMenusResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator('param', type({ Id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/documents',
    describeRoute({
      description:
        'Add a document (this document is analyzed to be saved in the correct folder and correct space)',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of documents created',
          headers: {
            Location: {
              schema: {
                description: 'path of the documents created',
                example: '/hub/spaces/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'json',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'AddContractAllowed?': 'boolean',
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: 'File',
        Title: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub/menus',
    describeRoute({
      description: 'Returns predefined folders and workbooks of the Hub for all the spaces',
      responses: { '200': SpaceMenusResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub/menus/all',
    describeRoute({
      description:
        'Returns predefined folders and workbooks of the Hub for all the spaces and customer spaces',
      responses: { '200': SpaceMenusAllResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/payslips',
    describeRoute({
      description:
        'Add a payslip (this document is analyzed to be saved in the correct folder and correct space)',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of documents created',
          headers: {
            Location: {
              schema: {
                description: 'path of the documents created',
                example: '/hub/spaces/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'json',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'AddContractAllowed?': 'boolean',
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: 'File',
        Title: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/spaces/:spaceId/documents',
    describeRoute({
      description:
        'Add a document in a space (this document is analyzed to be saved in the correct folder)',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of documents created',
          headers: {
            Location: {
              schema: {
                description: 'path of the documents created',
                example: '/hub/spaces/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ spaceId: 'string' })),
    validator(
      'json',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: 'File',
        Title: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub/spaces/:spaceId/menus',
    describeRoute({
      description: 'Returns predefined folders and workbooks of the Hub for the space',
      responses: { '200': MenusResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/spaces/:spaceId/payslips',
    describeRoute({
      description:
        'Add a payslip in a space (this document is analyzed to be saved in the correct folder)',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of documents created',
          headers: {
            Location: {
              schema: {
                description: 'path of the documents created',
                example: '/hub/spaces/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ spaceId: 'string' })),
    validator(
      'json',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        Title: 'string',
      }),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        File: 'File',
        Title: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
