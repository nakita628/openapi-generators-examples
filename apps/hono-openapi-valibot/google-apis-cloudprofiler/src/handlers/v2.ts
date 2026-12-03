import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CreateProfileRequestSchema, ProfileSchema } from '../components'

export const v2Handler = new Hono()
  .patch(
    '/v2/:name',
    describeRoute({
      description:
        'UpdateProfile updates the profile bytes and labels on the profile resource created in the online mode. Updating the bytes for profiles created in the offline mode is currently not supported: the profile content must be provided at the time of the profile creation.',
      operationId: 'cloudprofiler.projects.profiles.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          updateMask: v.string(),
        }),
      ),
    ),
    validator('json', ProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:parent/profiles',
    describeRoute({
      description:
        'CreateProfile creates a new profile resource in the online mode. The server ensures that the new profiles are created at a constant rate per deployment, so the creation request may hang for some time until the next profile session is available. The request may fail with ABORTED error if the creation is not available within ~1m, the response will indicate the duration of the backoff the client should take before attempting creating a profile again. The backoff duration is returned in google.rpc.RetryInfo extension on the response status. To a gRPC client, the extension will be return as a binary-serialized proto in the trailing metadata item named "google.rpc.retryinfo-bin". ',
      operationId: 'cloudprofiler.projects.profiles.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', CreateProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:parent/profiles:createOffline',
    describeRoute({
      description:
        'CreateOfflineProfile creates a new profile resource in the offline mode. The client provides the profile to create along with the profile bytes, the server records it.',
      operationId: 'cloudprofiler.projects.profiles.createOffline',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProfileSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
