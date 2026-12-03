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
  DetectDocumentTextResponseSchema,
  DetectDocumentTextRequestSchema,
} from '../components'

export const xAmzTargetTextractDetectDocumentTextHandler = new Hono().post(
  '/#X-Amz-Target=Textract.DetectDocumentText',
  describeRoute({
    operationId: 'DetectDocumentText',
    description:
      '<p>Detects text in the input document. Amazon Textract can detect lines of text and the words that make up a line of text. The input document must be in one of the following image formats: JPEG, PNG, PDF, or TIFF. <code>DetectDocumentText</code> returns the detected text in an array of <a>Block</a> objects. </p> <p>Each document page has as an associated <code>Block</code> of type PAGE. Each PAGE <code>Block</code> object is the parent of LINE <code>Block</code> objects that represent the lines of detected text on a page. A LINE <code>Block</code> object is a parent for each word that makes up the line. Words are represented by <code>Block</code> objects of type WORD.</p> <p> <code>DetectDocumentText</code> is a synchronous operation. To analyze documents asynchronously, use <a>StartDocumentTextDetection</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/textract/latest/dg/how-it-works-detecting.html">Document Text Detection</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DetectDocumentTextResponseSchema) } },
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
      'x-amz-target': z.literal('Textract.DetectDocumentText'),
    }),
  ),
  validator('json', DetectDocumentTextRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
