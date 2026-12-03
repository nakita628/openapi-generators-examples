import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CompleteVerificationRequestSchema,
  CompleteVerificationResponseSchema,
  FetchVerificationOptionsRequestSchema,
  FetchVerificationOptionsResponseSchema,
  GenerateVerificationTokenRequestSchema,
  GenerateVerificationTokenResponseSchema,
  ListVerificationsResponseSchema,
  VerifyLocationRequestSchema,
  VerifyLocationResponseSchema,
  VoiceOfMerchantStateSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/verificationTokens:generate',
    describeRoute({
      description:
        "Generates a token for the provided location data as a vetted [partner](https://support.google.com/business/answer/7674102). Throws PERMISSION_DENIED if the caller is not a vetted partner account. Throws FAILED_PRECONDITION if the caller's VettedStatus is INVALID.",
      operationId: 'mybusinessverifications.verificationTokens.generate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GenerateVerificationTokenResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['verificationTokens'],
    }),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', GenerateVerificationTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:location:fetchVerificationOptions',
    describeRoute({
      description:
        'Reports all eligible verification options for a location in a specific language.',
      operationId: 'mybusinessverifications.locations.fetchVerificationOptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(FetchVerificationOptionsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', type({ location: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', FetchVerificationOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name/VoiceOfMerchantState',
    describeRoute({
      description: 'Gets the VoiceOfMerchant state.',
      operationId: 'mybusinessverifications.locations.getVoiceOfMerchantState',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VoiceOfMerchantStateSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name:complete',
    describeRoute({
      description:
        'Completes a `PENDING` verification. It is only necessary for non `AUTO` verification methods. `AUTO` verification request is instantly `VERIFIED` upon creation.',
      operationId: 'mybusinessverifications.locations.verifications.complete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CompleteVerificationResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', CompleteVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name:verify',
    describeRoute({
      description: 'Starts the verification process for a location.',
      operationId: 'mybusinessverifications.locations.verify',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VerifyLocationResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    validator('json', VerifyLocationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/verifications',
    describeRoute({
      description: 'List verifications of a location, ordered by create time.',
      operationId: 'mybusinessverifications.locations.verifications.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListVerificationsResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', type({ parent: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
