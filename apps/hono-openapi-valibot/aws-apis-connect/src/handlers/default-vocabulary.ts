import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  AssociateDefaultVocabularyResponseSchema,
  AccessDeniedExceptionSchema,
} from '../components'

export const defaultVocabularyHandler = new Hono().put(
  '/default-vocabulary/:InstanceId/:LanguageCode',
  describeRoute({
    operationId: 'AssociateDefaultVocabulary',
    description:
      'Associates an existing vocabulary as the default. Contact Lens for Amazon Connect uses the vocabulary in post-call and real-time analysis sessions for the given language.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateDefaultVocabularyResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator(
    'param',
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      LanguageCode: v.picklist([
        'ar-AE',
        'de-CH',
        'de-DE',
        'en-AB',
        'en-AU',
        'en-GB',
        'en-IE',
        'en-IN',
        'en-US',
        'en-WL',
        'es-ES',
        'es-US',
        'fr-CA',
        'fr-FR',
        'hi-IN',
        'it-IT',
        'ja-JP',
        'ko-KR',
        'pt-BR',
        'pt-PT',
        'zh-CN',
        'en-NZ',
        'en-ZA',
      ]),
    }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.partial(
      v.object({
        VocabularyId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
