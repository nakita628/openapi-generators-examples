import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Textract.AnalyzeID'),
    }),
  ),
  validator('json', AnalyzeIDRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
