import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AmendmentDetailSchema,
  AmendmentSearchItemSearchResultSchema,
  BillSchema,
  BillPublicationListSchema,
  BillSortOrderSchema,
  BillStageDetailsSchema,
  BillStagePublicationListSchema,
  BillStageSittingSearchResultSchema,
  BillSummarySearchResultSchema,
  BillTypeCategorySchema,
  BillTypeSearchResultSchema,
  DecisionSchema,
  HouseSchema,
  NewsArticlesSummarySearchResultSchema,
  OriginatingHouseSchema,
  ProblemDetailsSchema,
  PublicationDocumentSchema,
  PublicationTypeSearchResultSchema,
  StageReferenceSearchResultSchema,
  StageSummarySearchResultSchema,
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

export const apiHandler = new Hono()
  .get(
    '/api/v1/BillTypes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillTypeSearchResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BillTypeSearchResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(BillTypeSearchResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of Bill types.',
      tags: ['BillTypes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Category: Type.Optional(BillTypeCategorySchema),
          Skip: Type.Optional(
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
          Take: Type.Optional(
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
    '/api/v1/Bills',
    describeRoute({
      operationId: 'GetBills',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillSummarySearchResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BillSummarySearchResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(BillSummarySearchResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of Bills.',
      tags: ['Bills'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SearchTerm: Type.Optional(Type.String()),
          Session: Type.Optional(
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
          CurrentHouse: Type.Optional(HouseSchema),
          OriginatingHouse: Type.Optional(OriginatingHouseSchema),
          MemberId: Type.Optional(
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
          DepartmentId: Type.Optional(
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
          BillStage: Type.Optional(
            Type.Array(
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
          ),
          BillStagesExcluded: Type.Optional(
            Type.Array(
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
          ),
          IsDefeated: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          IsWithdrawn: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          BillType: Type.Optional(
            Type.Array(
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
          ),
          SortOrder: Type.Optional(BillSortOrderSchema),
          BillIds: Type.Optional(
            Type.Array(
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
          ),
          Skip: Type.Optional(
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
          Take: Type.Optional(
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
    '/api/v1/Bills/:billId',
    describeRoute({
      operationId: 'GetBill',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BillSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BillSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(BillSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Return a Bill.',
      tags: ['Bills'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          billId: Codec(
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
    '/api/v1/Bills/:billId/NewsArticles',
    describeRoute({
      operationId: 'GetNewsArticles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NewsArticlesSummarySearchResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(NewsArticlesSummarySearchResultSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(NewsArticlesSummarySearchResultSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a list of news articles for a Bill.',
      tags: ['BillNews'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          billId: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Skip: Type.Optional(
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
          Take: Type.Optional(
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
    '/api/v1/Bills/:billId/Publications',
    describeRoute({
      operationId: 'GetBillPublication',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BillPublicationListSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BillPublicationListSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(BillPublicationListSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Return a list of Bill publications.',
      tags: ['Publications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          billId: Codec(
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
    '/api/v1/Bills/:billId/Stages',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StageSummarySearchResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(StageSummarySearchResultSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(StageSummarySearchResultSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns all Bill stages.',
      tags: ['Bills'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          billId: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Skip: Type.Optional(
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
          Take: Type.Optional(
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
    '/api/v1/Bills/:billId/Stages/:billStageId',
    describeRoute({
      operationId: 'GetBillStageDetails',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BillStageDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(BillStageDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(BillStageDetailsSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a Bill stage.',
      tags: ['Bills'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          billId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          billStageId: Codec(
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
    '/api/v1/Bills/:billId/Stages/:billStageId/Amendments',
    describeRoute({
      operationId: 'GetAmendments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AmendmentSearchItemSearchResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(AmendmentSearchItemSearchResultSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(AmendmentSearchItemSearchResultSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a list of amendments.',
      tags: ['Amendments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          billId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          billStageId: Codec(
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SearchTerm: Type.Optional(Type.String()),
          Decision: Type.Optional(DecisionSchema),
          MemberId: Type.Optional(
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
          Skip: Type.Optional(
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
          Take: Type.Optional(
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
    '/api/v1/Bills/:billId/Stages/:billStageId/Amendments/:amendmentId',
    describeRoute({
      operationId: 'GetAmendment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AmendmentDetailSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(AmendmentDetailSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(AmendmentDetailSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns an amendment.',
      tags: ['Amendments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          billId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          billStageId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          amendmentId: Codec(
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
    '/api/v1/Bills/:billId/Stages/:stageId/Publications',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillStagePublicationListSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(BillStagePublicationListSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(BillStagePublicationListSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Return a list of Bill stage publications.',
      tags: ['Publications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          billId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          stageId: Codec(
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
    '/api/v1/PublicationTypes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicationTypeSearchResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(PublicationTypeSearchResultSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(PublicationTypeSearchResultSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of publication types.',
      tags: ['PublicationTypes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Skip: Type.Optional(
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
          Take: Type.Optional(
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
    '/api/v1/Publications/:publicationId/Documents/:documentId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PublicationDocumentSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PublicationDocumentSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(PublicationDocumentSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Return information on a document.',
      tags: ['Documents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          publicationId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          documentId: Codec(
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
    '/api/v1/Publications/:publicationId/Documents/:documentId/Download',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Return a document.',
      tags: ['Documents'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          publicationId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          documentId: Codec(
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
    '/api/v1/Rss/Bills/:id.rss',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns an Rss feed of a certain Bill.',
      tags: ['Rss'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
    '/api/v1/Rss/allbills.rss',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Returns an Rss feed of all Bills.',
      tags: ['Rss'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Rss/privatebills.rss',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Returns an Rss feed of private Bills.',
      tags: ['Rss'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Rss/publicbills.rss',
    describeRoute({
      responses: { '200': { description: 'Success' } },
      summary: 'Returns an Rss feed of public Bills.',
      tags: ['Rss'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Sittings',
    describeRoute({
      operationId: 'GetSittings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BillStageSittingSearchResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(BillStageSittingSearchResultSchema)),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(BillStageSittingSearchResultSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of Sittings.',
      tags: ['Sittings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          House: Type.Optional(HouseSchema),
          DateFrom: Type.Optional(Type.String({ format: 'date-time' })),
          DateTo: Type.Optional(Type.String({ format: 'date-time' })),
          Skip: Type.Optional(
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
          Take: Type.Optional(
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
    '/api/v1/Stages',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StageReferenceSearchResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(StageReferenceSearchResultSchema)) },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(StageReferenceSearchResultSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of Bill stages.',
      tags: ['Stages'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Skip: Type.Optional(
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
          Take: Type.Optional(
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
