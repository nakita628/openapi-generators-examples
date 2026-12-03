import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  HmacKeySchema,
  HmacKeyMetadataSchema,
  HmacKeysMetadataSchema,
  ServiceAccountSchema,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects/:projectId/hmacKeys',
    describeRoute({
      description: 'Retrieves a list of HMAC keys matching the criteria.',
      operationId: 'storage.projects.hmacKeys.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HmacKeysMetadataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          pageToken: v.string(),
          serviceAccountEmail: v.string(),
          showDeletedKeys: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/hmacKeys',
    describeRoute({
      description: 'Creates a new HMAC key for the specified service account.',
      operationId: 'storage.projects.hmacKeys.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HmacKeySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator(
      'query',
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        serviceAccountEmail: v.string(),
        userProject: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/hmacKeys/:accessId',
    describeRoute({
      description: "Retrieves an HMAC key's metadata",
      operationId: 'storage.projects.hmacKeys.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HmacKeyMetadataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ projectId: v.string(), accessId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/hmacKeys/:accessId',
    describeRoute({
      description:
        'Updates the state of an HMAC key. See the HMAC Key resource descriptor for valid states.',
      operationId: 'storage.projects.hmacKeys.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HmacKeyMetadataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ projectId: v.string(), accessId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    validator('json', HmacKeyMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/hmacKeys/:accessId',
    describeRoute({
      description: 'Deletes an HMAC key.',
      operationId: 'storage.projects.hmacKeys.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ projectId: v.string(), accessId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/serviceAccount',
    describeRoute({
      description: "Get the email address of this project's Google Cloud Storage service account.",
      operationId: 'storage.projects.serviceAccount.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceAccountSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          uploadType: v.string(),
          userIp: v.string(),
          userProject: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
