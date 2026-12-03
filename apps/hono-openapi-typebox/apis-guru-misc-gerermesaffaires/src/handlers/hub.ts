import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MenusResponse, SpaceMenusResponse, SpaceMenusAllResponse } from '../components'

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

export const hubHandler = new Hono()
  .get(
    '/hub/business-groups/:Id/menus',
    describeRoute({
      description:
        'Returns predefined folders and workbooks of the Hub for all the spaces of the business group',
      responses: { '200': SpaceMenusResponse },
      security: [{ gma_auth: ['collaborator'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ Id: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/documents',
    describeRoute({
      description:
        'Add a document (this document is analyzed to be saved in the correct folder and correct space)',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          AddContractAllowed: Type.Optional(Type.Boolean({ examples: [true] })),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: Type.Optional(Type.String({ examples: ['Mon Document'] })),
          }),
          Title: Type.String({ examples: ['Facture décembre'] }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.String(),
          Title: Type.String({ examples: ['Facture décembre'] }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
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
      toStandardSchemaV1(
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          AddContractAllowed: Type.Optional(Type.Boolean({ examples: [true] })),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: Type.Optional(Type.String({ examples: ['Mon Document'] })),
          }),
          Title: Type.String({ examples: ['Facture décembre'] }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.String(),
          Title: Type.String({ examples: ['Facture décembre'] }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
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
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: Type.Optional(Type.String({ examples: ['Mon Document'] })),
          }),
          Title: Type.String({ examples: ['Facture décembre'] }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.String(),
          Title: Type.String({ examples: ['Facture décembre'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub/spaces/:spaceId/menus',
    describeRoute({
      description: 'Returns predefined folders and workbooks of the Hub for the space',
      responses: { '200': MenusResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub/spaces/:spaceId/payslips',
    describeRoute({
      description:
        'Add a payslip in a space (this document is analyzed to be saved in the correct folder)',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ Id: Type.Optional(Type.String({ examples: ['T1234'] })) }),
                ),
              ),
            },
          },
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
      'param',
      toStandardSchemaV1(Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: Type.Optional(Type.String({ examples: ['Mon Document'] })),
          }),
          Title: Type.String({ examples: ['Facture décembre'] }),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.String(),
          Title: Type.String({ examples: ['Facture décembre'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
