import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  AnalyzeIDResponseSchema,
  AnalyzeIDRequestSchema,
} from '../components'

export const xAmzTargetTextractAnalyzeIdHandler = new Hono().post(
  '/#X-Amz-Target=Textract.AnalyzeID',
  describeRoute({
    operationId: 'AnalyzeID',
    description:
      "Analyzes identity documents for relevant information. This information is extracted and returned as <code>IdentityDocumentFields</code>, which records both the normalized field and value of the extracted text. Unlike other Amazon Textract operations, <code>AnalyzeID</code> doesn't return any Geometry data.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AnalyzeIDResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'InvalidS3ObjectException',
        content: { 'application/json': { schema: resolver(InvalidS3ObjectExceptionSchema) } },
      },
      '482': {
        description: 'UnsupportedDocumentException',
        content: { 'application/json': { schema: resolver(UnsupportedDocumentExceptionSchema) } },
      },
      '483': {
        description: 'DocumentTooLargeException',
        content: { 'application/json': { schema: resolver(DocumentTooLargeExceptionSchema) } },
      },
      '484': {
        description: 'BadDocumentException',
        content: { 'application/json': { schema: resolver(BadDocumentExceptionSchema) } },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '486': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': { schema: resolver(ProvisionedThroughputExceededExceptionSchema) },
        },
      },
      '487': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '488': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Textract.AnalyzeID'),
    }),
  ),
  validator('json', AnalyzeIDRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
