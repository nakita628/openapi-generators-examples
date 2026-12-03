import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartTextTranslationJobResponseSchema,
  StartTextTranslationJobRequestSchema,
  UnsupportedLanguagePairExceptionSchema,
} from '../components'

export const xAmzTargetAwsShineFrontendService20170701StartTextTranslationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob',
    describeRoute({
      operationId: 'StartTextTranslationJob',
      description:
        '<p>Starts an asynchronous batch translation job. Use batch translation jobs to translate large volumes of text across multiple documents at once. For batch translation, you can input documents with different source languages (specify <code>auto</code> as the source language). You can specify one or more target languages. Batch translation translates each input document into each of the target languages. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/async.html">Asynchronous batch processing</a>.</p> <p>Batch translation jobs can be described with the <a>DescribeTextTranslationJob</a> operation, listed with the <a>ListTextTranslationJobs</a> operation, and stopped with the <a>StopTextTranslationJob</a> operation.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(StartTextTranslationJobResponseSchema) },
          },
        },
        '480': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '481': {
          description: 'UnsupportedLanguagePairException',
          content: {
            'application/json': { schema: resolver(UnsupportedLanguagePairExceptionSchema) },
          },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
        'x-amz-target': z.literal('AWSShineFrontendService_20170701.StartTextTranslationJob'),
      }),
    ),
    validator('json', StartTextTranslationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
