import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateManagedShortLinkRequestSchema,
  CreateManagedShortLinkResponseSchema,
  CreateShortDynamicLinkRequestSchema,
  CreateShortDynamicLinkResponseSchema,
  DynamicLinkStatsSchema,
  GetIosPostInstallAttributionRequestSchema,
  GetIosPostInstallAttributionResponseSchema,
  GetIosReopenAttributionRequestSchema,
  GetIosReopenAttributionResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/installAttribution',
    describeRoute({
      description: 'Get iOS strong/weak-match info for post-install attribution.',
      operationId: 'firebasedynamiclinks.installAttribution',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetIosPostInstallAttributionResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
      tags: ['v1'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', GetIosPostInstallAttributionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/managedShortLinks:create',
    describeRoute({
      description:
        "Creates a managed short Dynamic Link given either a valid long Dynamic Link or details such as Dynamic Link domain, Android and iOS app information. The created short Dynamic Link will not expire. This differs from CreateShortDynamicLink in the following ways: - The request will also contain a name for the link (non unique name for the front end). - The response must be authenticated with an auth token (generated with the admin service account). - The link will appear in the FDL list of links in the console front end. The Dynamic Link domain in the request must be owned by requester's Firebase project.",
      operationId: 'firebasedynamiclinks.managedShortLinks.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CreateManagedShortLinkResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
      tags: ['managedShortLinks'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreateManagedShortLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/reopenAttribution',
    describeRoute({
      description: 'Get iOS reopen attribution for app universal link open deeplinking.',
      operationId: 'firebasedynamiclinks.reopenAttribution',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetIosReopenAttributionResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
      tags: ['v1'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', GetIosReopenAttributionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/shortLinks',
    describeRoute({
      description:
        "Creates a short Dynamic Link given either a valid long Dynamic Link or details such as Dynamic Link domain, Android and iOS app information. The created short Dynamic Link will not expire. Repeated calls with the same long Dynamic Link or Dynamic Link information will produce the same short Dynamic Link. The Dynamic Link domain in the request must be owned by requester's Firebase project.",
      operationId: 'firebasedynamiclinks.shortLinks.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CreateShortDynamicLinkResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
      tags: ['shortLinks'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', CreateShortDynamicLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:dynamicLink/linkStats',
    describeRoute({
      description:
        'Fetches analytics stats of a short Dynamic Link for a given duration. Metrics include number of clicks, redirects, installs, app first opens, and app reopens.',
      operationId: 'firebasedynamiclinks.getLinkStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DynamicLinkStatsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
      tags: ['v1'],
    }),
    validator('param', z.object({ dynamicLink: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        durationDays: z.string().exactOptional(),
        sdkVersion: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
