import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AreaOfLawSchema,
  AreaOfLawResponseSchema,
  AttorneyRepresentationTypeSchema,
  AttorneyRepresentationTypeResponseSchema,
  AttorneyTypeSchema,
  AttorneyTypeResponseSchema,
  CaseClassSchema,
  CaseClassResponseSchema,
  CaseRelationshipTypeSchema,
  CaseRelationshipTypeResponseSchema,
  CaseStatusSchema,
  CaseStatusGroupSchema,
  CaseStatusGroupResponseSchema,
  CaseStatusResponseSchema,
  CaseTypeSchema,
  CaseTypeGroupSchema,
  CaseTypeGroupResponseSchema,
  CaseTypeResponseSchema,
  CauseOfActionSchema,
  CauseOfActionAdditionalDataSchema,
  CauseOfActionAdditionalDataResponseSchema,
  CauseOfActionGroupSchema,
  CauseOfActionGroupResponseSchema,
  CauseOfActionResponseSchema,
  ChargeSchema,
  ChargeAdditionalDataSchema,
  ChargeAdditionalDataResponseSchema,
  ChargeDegreeSchema,
  ChargeDegreeResponseSchema,
  ChargeGroupSchema,
  ChargeGroupResponseSchema,
  ChargeResponseSchema,
  ChargeSeveritySchema,
  ChargeSeverityResponseSchema,
  CourtSchema,
  CourtLocationSchema,
  CourtLocationResponseSchema,
  CourtResponseSchema,
  CourtServiceStatusSchema,
  CourtServiceStatusResponseSchema,
  CourtSystemSchema,
  CourtSystemResponseSchema,
  CourtTypeSchema,
  CourtTypeResponseSchema,
  ExceptionSchema,
  JudgeTypeSchema,
  JudgeTypeResponseSchema,
  JurisdictionGeoSchema,
  JurisdictionGeoResponseSchema,
  PartyRoleSchema,
  PartyRoleGroupSchema,
  PartyRoleGroupResponseSchema,
  PartyRoleResponseSchema,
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

export const masterDataHandler = new Hono()
  .get(
    '/masterData/areaOfLaw',
    describeRoute({
      description:
        'Returns AreaOfLaw Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> AreaOfLawQueryObject\n',
      operationId: 'getAreasOfLaw',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    areaOfLawArray: [
                      {
                        areaOfLawId: 'AOFLGAd9Ah5qkTRNw9',
                        caseClass: 'Civil',
                        caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                        createdDate: '2022-03-28T04:58:28+00:00',
                        name: 'Tax and Revenue',
                        object: 'AreaOfLaw',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'AreaOfLawResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AreaOfLawResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'AreaOfLaw Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/areaOfLaw/:areaOfLawId',
    describeRoute({
      description: 'AreaOfLaw Object for the given AreaOfLaw Id.\n',
      operationId: 'getAreaOfLaw',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    areaOfLawId: 'AOFLGAd9Ah5qkTRNw9',
                    caseClass: 'Civil',
                    caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                    createdDate: '2022-03-28T04:58:28+00:00',
                    name: 'Tax and Revenue',
                    object: 'AreaOfLaw',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AreaOfLawSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "areaOfLawId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'AreaOfLaw Object for the given AreaOfLaw Id.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ areaOfLawId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyRepresentationType',
    describeRoute({
      description:
        'Returns Attorney Representation Type Objects.\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below Schema section. Schema --> AttorneyRepresentationTypeQueryObject\n',
      operationId: 'getAttorneyRepresentationTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    attorneyRepresentationTypeArray: [
                      {
                        attorneyRepresentationTypeId: 'ATRPYgPMGJufoCsR6Q',
                        createdDate: '2022-03-28T04:59:20+00:00',
                        name: 'Self Represented',
                        object: 'AttorneyRepresentationType',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'AttorneyRepresentationTypeResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AttorneyRepresentationTypeResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Attorney Representation Type Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyRepresentationType/:attorneyRepresentationTypeId',
    describeRoute({
      description:
        'Returns Attorney Representation Type Object for the given attorneyRepresentationTypeId.\n',
      operationId: 'getAttorneyRepresentationType',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    attorneyRepresentationTypeId: 'ATRPYgPMGJufoCsR6Q',
                    createdDate: '2022-03-28T04:59:20+00:00',
                    name: 'Self Represented',
                    object: 'AttorneyRepresentationType',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AttorneyRepresentationTypeSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details:
                      "attorneyRepresentationTypeId: ATRPTgPMGJufoCsR6Q resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Attorney Representation Type Object for the given attorneyRepresentationTypeId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          attorneyRepresentationTypeId: Type.String({ minLength: 18, maxLength: 18 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyType',
    describeRoute({
      description:
        'Returns Attorney Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below Schema section. Schema --> AttorneyTypeQueryObject\n',
      operationId: 'getAttorneyTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    attorneyTypeArray: [
                      {
                        attorneyTypeId: 'ATYPWXtARwvzu5HLcf',
                        createdDate: '2022-03-28T04:59:12+00:00',
                        name: 'Lead Attorney',
                        object: 'AttorneyType',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'AttorneyTypeResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AttorneyTypeResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Attorney Type Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyType/:attorneyTypeId',
    describeRoute({
      description: 'Attorney Type Object for given Attorney Type Id.\n',
      operationId: 'getAttorneyType',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    attorneyTypeId: 'ATYPWXtARwvzu5HLcf',
                    createdDate: '2022-03-28T04:59:12+00:00',
                    name: 'Lead Attorney',
                    object: 'AttorneyType',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(AttorneyTypeSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "attorneyTypeId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Attorney Type Object for given Attorney Type Id.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ attorneyTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseClass',
    describeRoute({
      description:
        'Returns Case Class information.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseClassQueryObject\n',
      operationId: 'getCasesClass',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    caseClassArray: [
                      {
                        caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                        createdDate: '2022-03-28T04:58:28+00:00',
                        name: 'Civil',
                        object: 'CaseClass',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CaseClassResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseClassResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Case Class Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseClass/:caseClassId',
    describeRoute({
      description: 'Case Class for the given Case Class Id.\n',
      operationId: 'getCaseClass',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                    createdDate: '2022-03-28T04:58:28+00:00',
                    name: 'Civil',
                    object: 'CaseClass',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseClassSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "caseClassId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Case Class Object for the given Case Class Id.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ caseClassId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseRelationshipType',
    describeRoute({
      description:
        'Returns Case Relationship Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseRelationshipTypeQueryObject\n',
      operationId: 'getCaseRelationshipTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    caseRelationshipTypeArray: [
                      {
                        caseRelationshipTypeId: 'CRTPgkmnzpiBXstT3s',
                        createdDate: '2022-03-28T04:59:33+00:00',
                        name: 'Child Case',
                        object: 'CaseRelationshipType',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CaseRelationshipTypeResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseRelationshipTypeResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Case Relationship Type Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseRelationshipType/:caseRelationshipTypeId',
    describeRoute({
      description: 'Case Relationship Type Object for the given caseRelationshipTypeId.\n',
      operationId: 'getCaseRelationshipType',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    caseRelationshipTypeId: 'CRTPgkmnzpiBXstT3s',
                    createdDate: '2022-03-28T04:59:33+00:00',
                    name: 'Child Case',
                    object: 'CaseRelationshipType',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseRelationshipTypeSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details:
                      "caseRelationshipTypeId: CRTTgkmnzpiBXstT3s resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Case Relationship Type Object for the given caseRelationshipTypeId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ caseRelationshipTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatus',
    describeRoute({
      description:
        'Returns Case Status Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below Schema section. Schema --> CaseStatusQueryObject\n',
      operationId: 'getCasesStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    caseStatusArray: [
                      {
                        caseClassArray: ['Civil', 'Criminal'],
                        caseStatusGroup: 'Closed',
                        caseStatusGroupId: 'CSSG6ERqyFdydo52WK',
                        caseStatusId: 'CSSTBtqf3R2LYFt4j4',
                        createdDate: '2022-03-28T04:58:47+00:00',
                        name: 'Dismissed',
                        object: 'CaseStatus',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CaseStatusResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseStatusResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Case Status Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatus/:caseStatusId',
    describeRoute({
      description: 'Case Status Object for given Case Status Id.\n',
      operationId: 'getCaseStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    caseClassArray: ['Civil', 'Criminal'],
                    caseStatusGroup: 'Closed',
                    caseStatusGroupId: 'CSSG6ERqyFdydo52WK',
                    caseStatusId: 'CSSTBtqf3R2LYFt4j4',
                    createdDate: '2022-03-28T04:58:47+00:00',
                    name: 'Dismissed',
                    object: 'CaseStatus',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseStatusSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "caseStatusId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Returns the caseStatus information for the given caseStatusId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ caseStatusId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatusGroup',
    describeRoute({
      description:
        'Returns Case Status Group Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseStatusGroupQueryObject\n',
      operationId: 'getCaseStatusGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    caseStatusGroupArray: [
                      {
                        caseStatusGroupId: 'CSSG6ERqyFdydo52WK',
                        createdDate: '2022-03-28T04:58:47+00:00',
                        name: 'Closed',
                        object: 'CaseStatusGroup',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CaseStatusGroupResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseStatusGroupResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Case Status Group Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatusGroup/:caseStatusGroupId',
    describeRoute({
      description: 'CaseStatusGroup information for the given Id.\n',
      operationId: 'getCaseStatusGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    caseStatusGroupId: 'CSSG6ERqyFdydo52WK',
                    createdDate: '2022-03-28T04:58:47+00:00',
                    name: 'Closed',
                    object: 'CaseStatusGroup',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseStatusGroupSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "caseStatusGroupId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Returns the caseStatusGroup information for the given caseStatusGroupId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ caseStatusGroupId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseType',
    describeRoute({
      description:
        'Returns Case Type information.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseTypeQueryObject\n',
      operationId: 'getCaseTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    caseTypeArray: [
                      {
                        areaOfLaw: 'Tax and Revenue',
                        areaOfLawId: 'AOFLGAd9Ah5qkTRNw9',
                        caseClass: 'Civil',
                        caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                        caseTypeGroup: 'Tax and Revenue',
                        caseTypeGroupId: 'CTYGSpWaVityBQndsv',
                        caseTypeId: 'CTYPoLU7sWaGjWtkBx',
                        caseTypeTag: null,
                        createdDate: '2022-03-28T04:58:28+00:00',
                        name: 'Tax Claim',
                        object: 'CaseType',
                        saliCode: 'TAXR',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CaseTypeResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseTypeResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Case Type Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseType/:caseTypeId',
    describeRoute({
      description: 'CaseType Object for the given Case Type Id.\n',
      operationId: 'getCaseType',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    areaOfLaw: 'Tax and Revenue',
                    areaOfLawId: 'AOFLGAd9Ah5qkTRNw9',
                    caseClass: 'Civil',
                    caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                    caseTypeGroup: 'Tax and Revenue',
                    caseTypeGroupId: 'CTYGSpWaVityBQndsv',
                    caseTypeId: 'CTYPoLU7sWaGjWtkBx',
                    caseTypeTag: null,
                    createdDate: '2022-03-28T04:58:28+00:00',
                    name: 'Tax Claim',
                    object: 'CaseType',
                    saliCode: 'TAXR',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseTypeSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "caseTypeId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'CaseType Object for given Case Type Id.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ caseTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseTypeGroup',
    describeRoute({
      description:
        'Returns CaseTypeGroup Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CaseTypeGroupQueryObject\n',
      operationId: 'getCaseTypeGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    caseTypeGroupArray: [
                      {
                        areaOfLaw: 'Tax and Revenue',
                        areaOfLawId: 'AOFLGAd9Ah5qkTRNw9',
                        caseClass: 'Civil',
                        caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                        caseTypeGroupId: 'CTYGSpWaVityBQndsv',
                        createdDate: '2022-03-28T04:58:28+00:00',
                        name: 'Tax and Revenue',
                        object: 'CaseTypeGroup',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CaseTypeGroupResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseTypeGroupResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'CaseTypeGroup Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseTypeGroup/:caseTypeGroupId',
    describeRoute({
      description: 'Returns CaseType Group for the given CaseType Group Id.\n',
      operationId: 'getCaseTypeGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    areaOfLaw: 'Tax and Revenue',
                    areaOfLawId: 'AOFLGAd9Ah5qkTRNw9',
                    caseClass: 'Civil',
                    caseClassId: 'CSCLNjbKTN7Yfo2wdb',
                    caseTypeGroupId: 'CTYGSpWaVityBQndsv',
                    createdDate: '2022-03-28T04:58:28+00:00',
                    name: 'Tax and Revenue',
                    object: 'CaseTypeGroup',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CaseTypeGroupSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "caseTypeGroupId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'CaseType Group for the given CaseType Group Id.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ caseTypeGroupId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfAction',
    describeRoute({
      description:
        'Returns CauseOfAction Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CauseOfActionQueryObject\n',
      operationId: 'getCausesOfAction',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    causeOfActionArray: [
                      {
                        causeOfActionGroup: 'Consumer Credit and Unfair Debt Collection Claims',
                        causeOfActionGroupId: 'CAGPiHoKn66p3bkcNs',
                        causeOfActionId: 'CATNiHoKn66p3bkcNs',
                        createdDate: '2020-05-07T10:17:56+00:00',
                        name: 'Fair Credit Reporting Claim',
                        object: 'CauseOfAction',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CauseOfActionResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CauseOfActionResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'CauseOfAction Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfAction/:causeOfActionId',
    describeRoute({
      description: 'CauseOfAction Object for the given causeOfActionId.\n',
      operationId: 'getCauseOfAction',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    causeOfActionGroup: 'Consumer Credit and Unfair Debt Collection Claims',
                    causeOfActionGroupId: 'CAGPiHoKn66p3bkcNs',
                    causeOfActionId: 'CATNiHoKn66p3bkcNs',
                    createdDate: '2020-05-07T10:17:56+00:00',
                    name: 'Fair Credit Reporting Claim',
                    object: 'CauseOfAction',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CauseOfActionSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "causeOfActionGroupId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'CauseOfAction Object for the given causeOfActionId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ causeOfActionId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionAdditionalData',
    describeRoute({
      description:
        'Returns CauseOfActionAdditionaData Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CauseOfActionAdditionalDataQueryObject\n',
      operationId: 'getCausesOfActionAdditionalData',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    causeOfActionAdditionalDataArray: [
                      {
                        causeOfActionAdditionalDataId: 'CAADiHoKn66p3bkcNs',
                        createdDate: '2020-05-07T10:17:56+00:00',
                        object: 'CauseOfActionAdditionalData',
                        type: 'ActName',
                        value: 'Fair Credit Reporting Act',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CauseOfActionAdditionalDataResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CauseOfActionAdditionalDataResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'CauseOfActionAdditionaData Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionAdditionalData/:causeOfActionAdditionalDataId',
    describeRoute({
      description:
        'CauseOfActionAdditionalData Object for the given causeOfActionAdditionalDataId.\n',
      operationId: 'getCauseOfActionAdditionalData',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    causeOfActionAdditionalDataId: 'CAADiHoKn66p3bkcNs',
                    createdDate: '2020-05-07T10:17:56+00:00',
                    object: 'CauseOfActionAdditionalData',
                    type: 'ActName',
                    value: 'Fair Credit Reporting Act',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CauseOfActionAdditionalDataSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details:
                      "causeOfActionAdditionalDataId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'CauseOfActionAdditionalData Object for the given causeOfActionAdditionalDataId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          causeOfActionAdditionalDataId: Type.String({ minLength: 18, maxLength: 18 }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionGroup',
    describeRoute({
      description:
        'Returns CauseOfActionGroup Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CauseOfActionGroupQueryObject\n',
      operationId: 'getCausesOfActionGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    causeOfActionGroupArray: [
                      {
                        causeOfActionGroupId: 'CAGPiHoKn66p3bkcNs',
                        createdDate: '2020-05-07T10:17:56+00:00',
                        name: 'Consumer Credit and Unfair Debt Collection Claims',
                        object: 'CauseOfActionGroup',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CauseOfActionGroupResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CauseOfActionGroupResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'CauseOfActionGroup Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionGroup/:causeOfActionGroupId',
    describeRoute({
      description: 'CauseOfActionGroup Object for the given causeOfActionGroupId.\n',
      operationId: 'getCauseOfActionGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    causeOfActionGroupId: 'CAGPiHoKn66p3bkcNs',
                    createdDate: '2020-05-07T10:17:56+00:00',
                    name: 'Consumer Credit and Unfair Debt Collection Claims',
                    object: 'CauseOfActionGroup',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CauseOfActionGroupSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "causeOfActionGroupId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'CauseOfActionGroup Object for the given causeOfActionGroupId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ causeOfActionGroupId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/charge',
    describeRoute({
      description:
        'Returns Charge Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeQueryObject\n',
      operationId: 'getCharges',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    chargeArray: [
                      {
                        chargeGroup: 'Burglary',
                        chargeGroupId: 'CHGPiHoKn66p3bkcNs',
                        chargeId: 'CHRGiHoKn66p3bkcNs',
                        createdDate: '2020-05-07T10:17:56+00:00',
                        name: 'Assault Battery',
                        object: 'Charge',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'ChargeResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ChargeResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Charge Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/charge/:chargeId',
    describeRoute({
      description: 'Charge Object for the given chargeId.\n',
      operationId: 'getCharge',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    chargeGroup: 'Burglary',
                    chargeGroupId: 'CHGPiHoKn66p3bkcNs',
                    chargeId: 'CHRGiHoKn66p3bkcNs',
                    createdDate: '2020-05-07T10:17:56+00:00',
                    name: 'Assault Battery',
                    object: 'Charge',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ChargeSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "chargeId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Charge Object for the given chargeId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ chargeId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeAdditionalData',
    describeRoute({
      description:
        'Returns ChargeAdditionalData Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeAdditionalDataQueryObject\n',
      operationId: 'getChargesAdditionalData',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    chargeAdditionalDataArray: [
                      {
                        chargeAdditionalDataId: 'CHADiHoKn66p3bkcNs',
                        createdDate: '2020-05-07T10:17:56+00:00',
                        object: 'ChargeAdditionalData',
                        type: 'AgeModifier',
                        value: 'Under 21',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'ChargeAdditionalDataResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ChargeAdditionalDataResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Charge Additional Data Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeAdditionalData/:chargeAdditionalDataId',
    describeRoute({
      description: 'Charge Additional Data Object for the given chargeAdditionalDataId.\n',
      operationId: 'getChargeAdditionalData',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    chargeAdditionalDataId: 'CHADiHoKn66p3bkcNs',
                    createdDate: '2020-05-07T10:17:56+00:00',
                    object: 'ChargeAdditionalData',
                    type: 'AgeModifier',
                    value: 'Under 21',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ChargeAdditionalDataSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "chargeAdditionalDataId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Charge Additional Data Object for the given chargeAdditionalDataId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ chargeAdditionalDataId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeDegree',
    describeRoute({
      description:
        'Returns ChargeDegree Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeDegreeQueryObject\n',
      operationId: 'getChargesDegree',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    chargeDegreeArray: [
                      {
                        chargeDegreeId: 'CHDGiHoKn66p3bkcNs',
                        createdDate: '2020-05-07T10:17:56+00:00',
                        name: 'First',
                        object: 'ChargeDegree',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'ChargeDegreeResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ChargeDegreeResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'ChargeDegree Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeDegree/:chargeDegreeId',
    describeRoute({
      description: 'ChargeDegree Object for the given chargeDegreeId.\n',
      operationId: 'getChargeDegree',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    chargeDegreeId: 'CHDGiHoKn66p3bkcNs',
                    createdDate: '2020-05-07T10:17:56+00:00',
                    name: 'First',
                    object: 'ChargeDegree',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ChargeDegreeSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "chargeDegreeId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'ChargeDegree Object for the given chargeDegreeId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ chargeDegreeId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeGroup',
    describeRoute({
      description:
        'Returns Charge Group Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeGroupQueryObject\n',
      operationId: 'getChargeGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    chargeGroupArray: [
                      {
                        chargeGroupId: 'CHGPiHoKn66p3bkcNs',
                        createdDate: '2020-05-07T10:17:56+00:00',
                        name: 'Burglary',
                        object: 'ChargeGroup',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'ChargeGroupResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ChargeGroupResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Charge Group Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeGroup/:chargeGroupId',
    describeRoute({
      description: 'Charge Group Object for the given chargeGroupId.\n',
      operationId: 'getChargeGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    chargeGroupId: 'CHGPiHoKn66p3bkcNs',
                    createdDate: '2020-05-07T10:17:56+00:00',
                    name: 'Burglary',
                    object: 'ChargeGroup',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ChargeGroupSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "chargeGroupId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Charge Group Object for the given chargeGroupId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ chargeGroupId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeSeverity',
    describeRoute({
      description:
        'Returns ChargeSeverity Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> ChargeSeverityQueryObject\n',
      operationId: 'getChargesSeverity',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    chargeSeverityArray: [
                      {
                        chargeSeverityId: 'CHSEiHoKn66p3bkcNs',
                        createdDate: '2020-05-07T10:17:56+00:00',
                        name: 'Felony',
                        object: 'ChargeSeverity',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'ChargeSeverityResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ChargeSeverityResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'ChargeSeverity Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeSeverity/:chargeSeverityId',
    describeRoute({
      description: 'ChargeSeverity Object for the given chargeSeverityId.\n',
      operationId: 'getChargeSeverity',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    chargeSeverityId: 'CHSEiHoKn66p3bkcNs',
                    createdDate: '2020-05-07T10:17:56+00:00',
                    name: 'Felony',
                    object: 'ChargeSeverity',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ChargeSeveritySchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "chargeSeverityId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'ChargeSeverity Object for the given chargeSeverityId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ chargeSeverityId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court',
    describeRoute({
      description:
        'Returns the court information.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n        | **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtQueryObject\n',
      operationId: 'getCourts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    courtArray: [
                      {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORThSxcef8eGUSkuC/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORThSxcef8eGUSkuC',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORThSxcef8eGUSkuC/courtLocations',
                        courtServiceStatusAPI: null,
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-03-28T04:57:57+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORThSxcef8eGUSkuC/jurisdictionGeo',
                        name: 'Charlotte County Court',
                        nameAka: 'Charlotte County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CourtResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Court Objects.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId',
    describeRoute({
      description: 'Returns court information for given courtId.\n',
      operationId: 'getCourt',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    additionalLevels: null,
                    appealCourtsForCourtAPI:
                      'https://enterpriseapi.unicourt.com/masterData/court/CORThSxcef8eGUSkuC/appealCourts',
                    container: null,
                    containerType: null,
                    courtId: 'CORThSxcef8eGUSkuC',
                    courtLocationsForCourtAPI:
                      'https://enterpriseapi.unicourt.com/masterData/court/CORThSxcef8eGUSkuC/courtLocations',
                    courtServiceStatusAPI: null,
                    courtSystemId: 'COSY4vuCtGQeAmdDdN',
                    courtTypeId: 'COTPm8jjc2PAydpFhq',
                    createdDate: '2022-03-28T04:57:57+00:00',
                    jurisdictionGeoForCourtAPI:
                      'https://enterpriseapi.unicourt.com/masterData/court/CORThSxcef8eGUSkuC/jurisdictionGeo',
                    name: 'Charlotte County Court',
                    nameAka: 'Charlotte County Court of Florida',
                    object: 'Court',
                    system: 'Florida County Courts',
                    type: 'State',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "courtId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Court Object for given courtId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ courtId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/appealCourts',
    describeRoute({
      description: 'Returns Appeal Court Objects for given courtId.\n',
      operationId: 'getAppealCourtsForCourt',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    courtArray: [
                      {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCPT5Su5cuaNzGJ/appealCourts',
                        container: '2',
                        containerType: 'District',
                        courtId: 'CORTCPT5Su5cuaNzGJ',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCPT5Su5cuaNzGJ/courtLocations',
                        courtServiceStatusAPI: null,
                        courtSystemId: 'COSYfxcrESDUwb78GM',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-03-28T04:55:44+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTCPT5Su5cuaNzGJ/jurisdictionGeo',
                        name: 'Second District Court of Appeal',
                        nameAka: 'Second District Court of Appeal of Florida',
                        object: 'Court',
                        system: 'Florida Courts of Appeal',
                        type: 'State',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CourtResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 2,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "courtId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Appeal Court Objects for given courtId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ courtId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/courtLocations',
    describeRoute({
      description: 'Contains the Court Location Object for given courtId.\n',
      operationId: 'getCourtLocationsForCourt',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    courtLocationArray: [
                      {
                        city: 'Punta Gorda',
                        courtLocationId: 'COLO9g3fhYM4bmxveA',
                        courtServiceStatusAPI: null,
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO9g3fhYM4bmxveA/courts',
                        createdDate: '2022-03-28T04:57:57+00:00',
                        name: 'Charlotte County Courthouse',
                        object: 'CourtLocation',
                        stateName: 'Florida',
                        streetAddress1: '350 East Marion Avenue',
                        streetAddress2: null,
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CourtLocationResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtLocationResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "courtId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Associated Court Location for given courtId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ courtId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/jurisdictionGeo',
    describeRoute({
      description: 'Returns Jurisdiction Geo Objects for given courtId.\n',
      operationId: 'getJurisdictionGeoForCourt',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    jurisdictionGeoArray: [
                      {
                        city: null,
                        country: 'United States of America',
                        county: 'Charlotte',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO8s7HvM84dLvVMu/courts?pageNumber=1',
                        createdDate: '2022-03-28T04:57:57+00:00',
                        fipsCode: '12015',
                        jurisdictionGeoId: 'JUGO8s7HvM84dLvVMu',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                    ],
                    nextPageAPI: null,
                    object: 'JurisdictionGeoResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(JurisdictionGeoResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "courtId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Jurisdiction Geo Objects for given courtId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ courtId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('state', { examples: ['state'], default: 'state' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation',
    describeRoute({
      description:
        'Returns the Courthouse Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtLocationQueryObject\n',
      operationId: 'getCourtLocations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    courtLocationArray: [
                      {
                        city: 'Punta Gorda',
                        courtLocationId: 'COLO9g3fhYM4bmxveA',
                        courtServiceStatusAPI: null,
                        courtsForCourtLocationAPI:
                          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLO9g3fhYM4bmxveA/courts',
                        createdDate: '2022-03-28T04:57:57+00:00',
                        name: 'Charlotte County Courthouse',
                        object: 'CourtLocation',
                        stateName: 'Florida',
                        streetAddress1: '350 East Marion Avenue',
                        streetAddress2: null,
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CourtLocationResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtLocationResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Courthouse Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation/:courtLocationId',
    describeRoute({
      description: 'Contains the Court Location Object.\n',
      operationId: 'getCourtLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    city: 'Los Angeles',
                    courtLocationId: 'COLOV75AKgqMqnfVhM',
                    courtServiceStatusAPI: null,
                    courtsForCourtLocationAPI:
                      'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOV75AKgqMqnfVhM/courts',
                    createdDate: '2022-03-28T04:55:34+00:00',
                    name: 'Airport Courthouse',
                    object: 'CourtLocation',
                    stateName: 'California',
                    streetAddress1: '11701 South La Cienega Blvd',
                    streetAddress2: null,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtLocationSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "courtLocationId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Courthouse Object for given Court Location Id.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ courtLocationId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation/:courtLocationId/courts',
    describeRoute({
      description: 'Returns Associated Court for given Court Location.\n',
      operationId: 'getCourtsForCourtLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    courtArray: [
                      {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORTV4vCEaKrhystBz',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
                        courtServiceStatusAPI: null,
                        courtSystemId: 'COSYACHBdMewtaG5DY',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-03-28T04:55:33+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/jurisdictionGeo',
                        name: 'Los Angeles County Superior Court',
                        nameAka: 'Los Angeles County Superior Court of California',
                        object: 'Court',
                        system: 'California Superior Courts',
                        type: 'State',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CourtResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "courtLocationId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Associated Court for given Court Location.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ courtLocationId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtServiceStatus',
    describeRoute({
      description:
        'Returns Court Service Status Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtServiceStatusQueryObject\n',
      operationId: 'getCourtsServiceStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    courtServiceStatusArray: [
                      {
                        caseClassIdArray: [
                          'CSCL5gVt3ajESiCq6c',
                          'CSCL6U8qZ7ecuPisiq',
                          'CSCLNjbKTN7Yfo2wdb',
                        ],
                        caseDocumentOrderServiceStatus: {
                          object: 'ServiceStatus',
                          serviceDetails: 'notAcceptingDocOrders',
                          serviceStatusDownDetails: {
                            details: null,
                            eta: null,
                            object: 'ServiceStatusDownDetails',
                            reason: 'underMaintenance',
                          },
                          serviceUp: false,
                        },
                        caseTrackServiceStatus: {
                          object: 'ServiceStatus',
                          serviceDetails: 'acceptingCaseTrack',
                          serviceStatusDownDetails: null,
                          serviceUp: true,
                        },
                        caseUpdateServiceStatus: {
                          object: 'ServiceStatus',
                          serviceDetails: 'acceptingCaseUpdates',
                          serviceStatusDownDetails: null,
                          serviceUp: true,
                        },
                        courtIdArray: [
                          'CORTV4aEeXrmSPoLiX',
                          'CORTVLdvVHX9TRtjaG',
                          'CORTc6yA9LdueEeq6s',
                          'CORTgrvCyVcfQvx7fZ',
                          'CORThhL89U8NwCp6Hi',
                          'CORTiZhKezviB4476p',
                        ],
                        courtLocationIdArray: [
                          'COLO2q2ypwMmLHioSP',
                          'COLOAXm4reiUk5BMzu',
                          'COLODVmYbdxMMtgCMD',
                          'COLOVuCx3nmaHVfDkg',
                          'COLObFyxCXi2Vz9gfk',
                          'COLOns6m5hVkmSMPGk',
                        ],
                        courtServiceStatusId: 'CTSSf45fd1bd792e97',
                        object: 'CourtServiceStatus',
                        serviceStatusAsOn: '2023-02-22T12:52:25+00:00',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CourtServiceStatusResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtServiceStatusResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Court Service Status Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtServiceStatus/:courtServiceStatusId',
    describeRoute({
      description: 'Court Service Status Object for the given courtServiceStatusId.\n',
      operationId: 'getCourtServiceStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    caseClassIdArray: [
                      'CSCL5gVt3ajESiCq6c',
                      'CSCL6U8qZ7ecuPisiq',
                      'CSCLNjbKTN7Yfo2wdb',
                    ],
                    caseDocumentOrderServiceStatus: {
                      object: 'ServiceStatus',
                      serviceDetails: 'notAcceptingDocOrders',
                      serviceStatusDownDetails: {
                        details: null,
                        eta: null,
                        object: 'ServiceStatusDownDetails',
                        reason: 'underMaintenance',
                      },
                      serviceUp: false,
                    },
                    caseTrackServiceStatus: {
                      object: 'ServiceStatus',
                      serviceDetails: 'acceptingCaseUpdates',
                      serviceStatusDownDetails: null,
                      serviceUp: true,
                    },
                    caseUpdateServiceStatus: {
                      object: 'ServiceStatus',
                      serviceDetails: 'acceptingCaseUpdates',
                      serviceStatusDownDetails: null,
                      serviceUp: true,
                    },
                    courtIdArray: [
                      'CORTV4aEeXrmSPoLiX',
                      'CORTVLdvVHX9TRtjaG',
                      'CORTc6yA9LdueEeq6s',
                      'CORTgrvCyVcfQvx7fZ',
                      'CORThhL89U8NwCp6Hi',
                      'CORTiZhKezviB4476p',
                    ],
                    courtLocationIdArray: [
                      'COLO2q2ypwMmLHioSP',
                      'COLOAXm4reiUk5BMzu',
                      'COLODVmYbdxMMtgCMD',
                      'COLOVuCx3nmaHVfDkg',
                      'COLObFyxCXi2Vz9gfk',
                      'COLOns6m5hVkmSMPGk',
                    ],
                    courtServiceStatusId: 'CTSSf45fd1bd792e97',
                    object: 'CourtServiceStatus',
                    serviceStatusAsOn: '2023-02-22T12:52:25+00:00',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtServiceStatusSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "courtServiceStatusId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Court Service Status Object for the given courtServiceStatusId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ courtServiceStatusId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtSystem',
    describeRoute({
      description:
        'Returns the Court System Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n        | **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtSystemQueryObject\n',
      operationId: 'getCourtSystems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    courtSystemArray: [
                      {
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtType: 'State',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-03-28T04:55:51+00:00',
                        name: 'Florida County Courts',
                        object: 'CourtSystem',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CourtSystemResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtSystemResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Court System Objects.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtSystem/:courtSystemId',
    describeRoute({
      description: 'Contains the Court System object.\n',
      operationId: 'getCourtSystem',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    courtSystemId: 'COSY4vuCtGQeAmdDdN',
                    courtType: 'State',
                    courtTypeId: 'COTPm8jjc2PAydpFhq',
                    createdDate: '2022-03-28T04:55:51+00:00',
                    name: 'Florida County Courts',
                    object: 'CourtSystem',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtSystemSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "courtSystemId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Court System Object for given courtSystemId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ courtSystemId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtType',
    describeRoute({
      description:
        'Returns the Court Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n        | **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> CourtTypeQueryObject\n',
      operationId: 'getCourtTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    courtTypeArray: [
                      {
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-03-28T04:49:02+00:00',
                        name: 'State',
                        object: 'CourtType',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CourtTypeResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtTypeResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Court Type Objects.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtType/:courtTypeId',
    describeRoute({
      description: 'Contains the Court Type Object.\n',
      operationId: 'getCourtType',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    courtTypeId: 'COTPm8jjc2PAydpFhq',
                    createdDate: '2022-03-28T04:49:02+00:00',
                    name: 'State',
                    object: 'CourtType',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtTypeSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "courtTypeId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Court Type Object for given courtTypeId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ courtTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/judgeType',
    describeRoute({
      description:
        'Returns Judge Type Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> JudgeTypeQueryObject\n',
      operationId: 'getJudgeTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    judgeTypeArray: [
                      {
                        createdDate: '2022-03-28T04:59:06+00:00',
                        judgeTypeId: 'JGTPkwrfzkDJUvxpN9',
                        name: 'Judge',
                        object: 'JudgeType',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'JudgeTypeResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(JudgeTypeResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Judge Type Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/judgeType/:judgeTypeId',
    describeRoute({
      description: 'Judge Type Object for the given judgeTypeId.\n',
      operationId: 'getJudgeType',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    createdDate: '2022-03-28T04:59:06+00:00',
                    judgeTypeId: 'JGTPkwrfzkDJUvxpN9',
                    name: 'Judge',
                    object: 'JudgeType',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(JudgeTypeSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details:
                      "judgeTypeId: JGTZkwrfzkDJUvxpN9 resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Judge Type Object for the given judgeTypeId.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ judgeTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo',
    describeRoute({
      description:
        'Returns the Jurisdiction Geo Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> JurisdictionGeoQueryObject\n',
      operationId: 'getJurisdictionsGeo',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    jurisdictionGeoArray: [
                      {
                        city: null,
                        country: 'United States of America',
                        county: 'Charlotte',
                        courtsForJurisdictionGeoAPI:
                          'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO8s7HvM84dLvVMu/courts?pageNumber=1',
                        createdDate: '2022-03-28T04:57:57+00:00',
                        fipsCode: '12015',
                        jurisdictionGeoId: 'JUGO8s7HvM84dLvVMu',
                        object: 'JurisdictionGeo',
                        state: 'Florida',
                        zipCodeArray: [],
                      },
                    ],
                    nextPageAPI: null,
                    object: 'JurisdictionGeoResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(JurisdictionGeoResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Jurisdiction Geo Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('state', { examples: ['state'], default: 'state' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo/:jurisdictionGeoId',
    describeRoute({
      description: 'Returns the Jurisdiction Geo Object for given Jurisdiction Geo Id.\n',
      operationId: 'getJurisdictionGeo',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    city: null,
                    country: 'United States of America',
                    county: 'Charlotte',
                    courtsForJurisdictionGeoAPI:
                      'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO8s7HvM84dLvVMu/courts?pageNumber=1',
                    createdDate: '2022-03-28T04:57:57+00:00',
                    fipsCode: '12015',
                    jurisdictionGeoId: 'JUGO8s7HvM84dLvVMu',
                    object: 'JurisdictionGeo',
                    state: 'Florida',
                    zipCodeArray: [],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(JurisdictionGeoSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "jurisdictionGeoId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Jurisdiction Geo Object for given Jurisdiction Geo Id.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ jurisdictionGeoId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo/:jurisdictionGeoId/courts',
    describeRoute({
      description: 'Returns Associated Court for given Jurisdiction Geo.\n',
      operationId: 'getCourtsForJurisdictionGeo',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    courtArray: [
                      {
                        additionalLevels: null,
                        appealCourtsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORThSxcef8eGUSkuC/appealCourts',
                        container: null,
                        containerType: null,
                        courtId: 'CORThSxcef8eGUSkuC',
                        courtLocationsForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORThSxcef8eGUSkuC/courtLocations',
                        courtServiceStatusAPI: null,
                        courtSystemId: 'COSY4vuCtGQeAmdDdN',
                        courtTypeId: 'COTPm8jjc2PAydpFhq',
                        createdDate: '2022-03-28T04:57:57+00:00',
                        jurisdictionGeoForCourtAPI:
                          'https://enterpriseapi.unicourt.com/masterData/court/CORThSxcef8eGUSkuC/jurisdictionGeo',
                        name: 'Charlotte County Court',
                        nameAka: 'Charlotte County Court of Florida',
                        object: 'Court',
                        system: 'Florida County Courts',
                        type: 'State',
                      },
                    ],
                    nextPageAPI: null,
                    object: 'CourtResponse',
                    pageNumber: 1,
                    previousPageAPI: null,
                    totalCount: 2,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CourtResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "jurisdictionGeoId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Associated Court for given Jurisdiction Geo.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ jurisdictionGeoId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRole',
    describeRoute({
      description:
        'Returns Party Role Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> PartyRoleQueryObject\n',
      operationId: 'getPartyRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    nextPageAPI: null,
                    object: 'PartyRoleResponse',
                    pageNumber: 1,
                    partyRoleArray: [
                      {
                        createdDate: '2022-03-28T04:58:56+00:00',
                        description: null,
                        name: 'Administrator',
                        object: 'PartyRole',
                        partyRoleGroup: 'Participant',
                        partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                        partyRoleId: 'PTYRVRgMKueGmhnxRN',
                      },
                    ],
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PartyRoleResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Party Role Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRole/:partyRoleId',
    describeRoute({
      description: 'Returns Party Role Object for given Party Role Id.\n',
      operationId: 'getPartyRole',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    createdDate: '2022-03-28T04:58:56+00:00',
                    description: null,
                    name: 'Administrator',
                    object: 'PartyRole',
                    partyRoleGroup: 'Participant',
                    partyRoleGroupId: 'PTYGZPUbQam7EQqkoN',
                    partyRoleId: 'PTYRVRgMKueGmhnxRN',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PartyRoleSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "partyRoleId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Party Role Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ partyRoleId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRoleGroup',
    describeRoute({
      description:
        'Returns Party Role Group Object.\n\n## Logical Operators\n| Connector | Description  | Example |\n| ------| ------|------|\n| **AND** |Find data containing all connected terms.|**google AND facebook**|\n| **OR**  |Find data containing any connected term.| **order OR decision**|\n| **NOT** |Exclude data.| **google NOT apple**.|\n| **“[phrase]”** |Find an exact phrase.| **"Google Inc”** |\n| **( … )** |Parenthesis may be used to group sets of terms of connectors.| **google (facebook OR apple)**.|\n\n### All Filter Query parameters supported for this API can be found in below schema section. Schema --> PartyRoleGroupQueryObject\n',
      operationId: 'getPartyRoleGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleListQuery: {
                  value: {
                    nextPageAPI: null,
                    object: 'PartyRoleGroupResponse',
                    pageNumber: 1,
                    partyRoleGroupArray: [
                      {
                        createdDate: '2022-03-28T04:58:56+00:00',
                        description: null,
                        name: 'Party Offensive',
                        object: 'PartyRoleGroup',
                        partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                      },
                    ],
                    previousPageAPI: null,
                    totalCount: 1,
                    totalPages: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PartyRoleGroupResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                sampleInvalidInputQuery: {
                  $ref: '#/components/examples/SAMPLE_INVALID_INPUT_QUERY',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the request is invalid.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Party Role Group Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              examples: ['asc'],
              default: 'asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRoleGroup/:partyRoleGroupId',
    describeRoute({
      description: 'Returns Party Role Group Object for given Party Role Group Id.\n',
      operationId: 'getPartyRoleGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                sampleFoundResource: {
                  value: {
                    createdDate: '2022-03-28T04:58:56+00:00',
                    description: null,
                    name: 'Party Offensive',
                    object: 'PartyRoleGroup',
                    partyRoleGroupId: 'PTYGBnjxbx6tKNfVEP',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PartyRoleGroupSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                sampleNotFoundResource: {
                  value: {
                    code: 'UN404',
                    details: "partyRoleGroupId resource you were looking for doesn't exist.",
                    message: 'RESOURCE_NOT_FOUND',
                    object: 'Exception',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if the resource is not found.',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                INTERNAL_SERVER_ERROR: { $ref: '#/components/examples/INTERNAL_SERVER_ERROR' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Returned if an error occurs while retrieving the data.',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Party Role Group Object.',
      tags: ['Court Standards API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ partyRoleGroupId: Type.String({ minLength: 18, maxLength: 18 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
