import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  InvalidS3ObjectExceptionSchema,
  UnsupportedDocumentExceptionSchema,
  DocumentTooLargeExceptionSchema,
  BadDocumentExceptionSchema,
  AccessDeniedExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  AnalyzeExpenseResponseSchema,
  AnalyzeExpenseRequestSchema,
} from '../components'

export const xAmzTargetTextractAnalyzeExpenseHandler = new Hono().post(
  '/#X-Amz-Target=Textract.AnalyzeExpense',
  describeRoute({
    operationId: 'AnalyzeExpense',
    description:
      '<p> <code>AnalyzeExpense</code> synchronously analyzes an input document for financially related relationships between text.</p> <p>Information is returned as <code>ExpenseDocuments</code> and seperated as follows:</p> <ul> <li> <p> <code>LineItemGroups</code>- A data set containing <code>LineItems</code> which store information about the lines of text, such as an item purchased and its price on a receipt.</p> </li> <li> <p> <code>SummaryFields</code>- Contains all other information a receipt, such as header information or the vendors name.</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AnalyzeExpenseResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidS3ObjectException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidS3ObjectExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'UnsupportedDocumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedDocumentExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DocumentTooLargeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DocumentTooLargeExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'BadDocumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BadDocumentExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ProvisionedThroughputExceededExceptionSchema),
            ),
          },
        },
      },
      '487': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '488': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('Textract.AnalyzeExpense'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AnalyzeExpenseRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
