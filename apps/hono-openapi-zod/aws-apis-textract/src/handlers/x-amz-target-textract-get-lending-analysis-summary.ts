import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  InvalidS3ObjectExceptionSchema,
  AccessDeniedExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  InvalidJobIdExceptionSchema,
  InvalidKMSKeyExceptionSchema,
  GetLendingAnalysisSummaryResponseSchema,
  GetLendingAnalysisSummaryRequestSchema,
} from '../components'

export const xAmzTargetTextractGetLendingAnalysisSummaryHandler = new Hono().post(
  '/#X-Amz-Target=Textract.GetLendingAnalysisSummary',
  describeRoute({
    operationId: 'GetLendingAnalysisSummary',
    description:
      "<p>Gets summarized results for the <code>StartLendingAnalysis</code> operation, which analyzes text in a lending document. The returned summary consists of information about documents grouped together by a common document type. Information like detected signatures, page numbers, and split documents is returned with respect to the type of grouped document. </p> <p>You start asynchronous text analysis by calling <code>StartLendingAnalysis</code>, which returns a job identifier (<code>JobId</code>). When the text analysis operation finishes, Amazon Textract publishes a completion status to the Amazon Simple Notification Service (Amazon SNS) topic that's registered in the initial call to <code>StartLendingAnalysis</code>. </p> <p>To get the results of the text analysis operation, first check that the status value published to the Amazon SNS topic is SUCCEEDED. If so, call <code>GetLendingAnalysisSummary</code>, and pass the job identifier (<code>JobId</code>) from the initial call to <code>StartLendingAnalysis</code>.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetLendingAnalysisSummaryResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ProvisionedThroughputExceededException',
        content: {
          'application/json': { schema: resolver(ProvisionedThroughputExceededExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidJobIdException',
        content: { 'application/json': { schema: resolver(InvalidJobIdExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '485': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '486': {
        description: 'InvalidS3ObjectException',
        content: { 'application/json': { schema: resolver(InvalidS3ObjectExceptionSchema) } },
      },
      '487': {
        description: 'InvalidKMSKeyException',
        content: { 'application/json': { schema: resolver(InvalidKMSKeyExceptionSchema) } },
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
      'x-amz-target': z.literal('Textract.GetLendingAnalysisSummary'),
    }),
  ),
  validator('json', GetLendingAnalysisSummaryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
