import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const v8Handler = new Hono()
  .post(
    '/v8/artifacts',
    describeRoute({
      description: 'Query information about an array of artifacts.',
      operationId: 'artifactQuery',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.record(
                  z.string(),
                  z
                    .xor([
                      z.object({
                        size: z.number(),
                        tag: z.string().exactOptional(),
                        taskDurationMs: z.number(),
                      }),
                      z.object({
                        message: z.string(),
                        name: z.string(),
                        stack: z.string().exactOptional(),
                      }),
                    ])
                    .nullable(),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'Invalid token\nThe request is missing an authentication token' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'The customer has reached their spend cap limit and has been paused. An owner can disable the cap or raise the limit in settings.\nThe Remote Caching usage limit has been reached for this account for this billing cycle.\nRemote Caching has been disabled for this team or user. An owner can enable it in the billing settings.\nYou do not have permission to access this resource.',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Query information about an artifact',
      tags: ['artifacts'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'json',
      z.object({ hashes: z.array(z.string()).meta({ description: 'artifact hashes' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v8/artifacts/events',
    describeRoute({
      description:
        'Records an artifacts cache usage event. The body of this request is an array of cache usage events. The supported event types are `HIT` and `MISS`. The source is either `LOCAL` the cache event was on the users filesystem cache or `REMOTE` if the cache event is for a remote cache. When the event is a `HIT` the request also accepts a number `duration` which is the time taken to generate the artifact in the cache.',
      operationId: 'recordEvents',
      responses: {
        '200': { description: 'Success. Event recorded.' },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the headers is invalid',
        },
        '401': { description: 'Invalid token\nThe request is missing an authentication token' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'The customer has reached their spend cap limit and has been paused. An owner can disable the cap or raise the limit in settings.\nThe Remote Caching usage limit has been reached for this account for this billing cycle.\nRemote Caching has been disabled for this team or user. An owner can enable it in the billing settings.\nYou do not have permission to access this resource.',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Record an artifacts cache usage event',
      tags: ['artifacts'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'header',
      z.object({
        'x-artifact-client-ci': z
          .string()
          .max(50)
          .meta({
            description:
              'The continuous integration or delivery environment where this artifact is downloaded.',
            examples: ['VERCEL'],
          })
          .exactOptional(),
        'x-artifact-client-interactive': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .meta({
            description: '1 if the client is an interactive shell. Otherwise 0',
            examples: [0],
          })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.array(
        z.strictObject({
          duration: z
            .number()
            .meta({
              description:
                'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
              examples: [400],
            })
            .exactOptional(),
          event: z
            .enum(['HIT', 'MISS'])
            .meta({
              description:
                'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
            }),
          hash: z
            .string()
            .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
          sessionId: z
            .string()
            .meta({
              description:
                'A UUID (universally unique identifer) for the session that generated this event.',
            }),
          source: z
            .enum(['LOCAL', 'REMOTE'])
            .meta({
              description:
                "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/status',
    describeRoute({
      description:
        'Check the status of Remote Caching for this principal. Returns a JSON-encoded status indicating if Remote Caching is enabled, disabled, or disabled due to usage limits.',
      operationId: 'status',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ status: z.enum(['disabled', 'enabled', 'over_limit', 'paused']) }),
              ),
            },
          },
          description: '',
        },
        '400': { description: '' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': { description: 'You do not have permission to access this resource.' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Get status of Remote Caching for this principal',
      tags: ['artifacts'],
    }),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v8/artifacts/:hash',
    describeRoute({
      description:
        'Downloads a cache artifact indentified by its `hash` specified on the request path. The artifact is downloaded as an octet-stream. The client should verify the content-length header and response body.',
      operationId: 'downloadArtifact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description: 'An octet stream response that will be piped to the response stream.',
              },
            },
          },
          description:
            'The artifact was found and is downloaded as a stream. Content-Length should be verified.',
        },
        '400': {
          description:
            'One of the provided values in the request query is invalid.\nOne of the provided values in the headers is invalid',
        },
        '401': { description: 'Invalid token\nThe request is missing an authentication token' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'The customer has reached their spend cap limit and has been paused. An owner can disable the cap or raise the limit in settings.\nThe Remote Caching usage limit has been reached for this account for this billing cycle.\nRemote Caching has been disabled for this team or user. An owner can enable it in the billing settings.\nYou do not have permission to access this resource.',
        },
        '404': { description: 'The artifact was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Download a cache artifact',
      tags: ['artifacts'],
    }),
    validator(
      'param',
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'header',
      z.object({
        'x-artifact-client-ci': z
          .string()
          .max(50)
          .meta({
            description:
              'The continuous integration or delivery environment where this artifact is downloaded.',
            examples: ['VERCEL'],
          })
          .exactOptional(),
        'x-artifact-client-interactive': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .meta({
            description: '1 if the client is an interactive shell. Otherwise 0',
            examples: [0],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v8/artifacts/:hash',
    describeRoute({
      description:
        'Uploads a cache artifact identified by the `hash` specified on the path. The cache artifact can then be downloaded with the provided `hash`.',
      operationId: 'uploadArtifact',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  urls: z
                    .array(z.string())
                    .meta({
                      description: 'Array of URLs where the artifact was updated',
                      examples: [
                        ['https://api.vercel.com/v2/now/artifact/12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                      ],
                    }),
                }),
              ),
            },
          },
          description: 'File successfully uploaded',
        },
        '400': {
          description:
            'One of the provided values in the request query is invalid.\nOne of the provided values in the headers is invalid\nFile size is not valid',
        },
        '401': { description: 'Invalid token\nThe request is missing an authentication token' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'The customer has reached their spend cap limit and has been paused. An owner can disable the cap or raise the limit in settings.\nThe Remote Caching usage limit has been reached for this account for this billing cycle.\nRemote Caching has been disabled for this team or user. An owner can enable it in the billing settings.\nYou do not have permission to access this resource.',
        },
      },
      security: [{ bearerToken: [] }],
      summary: 'Upload a cache artifact',
      tags: ['artifacts'],
    }),
    validator(
      'param',
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    validator(
      'header',
      z.object({
        'content-length': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'The artifact size in bytes' }),
        'x-artifact-duration': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({
            description: 'The time taken to generate the uploaded artifact in milliseconds.',
            examples: [400],
          })
          .exactOptional(),
        'x-artifact-client-ci': z
          .string()
          .max(50)
          .meta({
            description:
              'The continuous integration or delivery environment where this artifact was generated.',
            examples: ['VERCEL'],
          })
          .exactOptional(),
        'x-artifact-client-interactive': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1),
          )
          .meta({
            description: '1 if the client is an interactive shell. Otherwise 0',
            examples: [0],
          })
          .exactOptional(),
        'x-artifact-tag': z
          .string()
          .max(600)
          .meta({
            description:
              'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
            examples: ['Tc0BmHvJYMIYJ62/zx87YqO0Flxk+5Ovip25NY825CQ='],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v8/artifacts/:hash',
    describeRoute({
      description:
        'Check that a cache artifact with the given `hash` exists. This request returns response headers only and is equivalent to a `GET` request to this endpoint where the response contains no body.',
      operationId: 'artifactExists',
      responses: {
        '200': { description: 'The artifact was found and headers are returned' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'Invalid token\nThe request is missing an authentication token' },
        '402': {
          description:
            'The account was soft-blocked for an unhandled reason.\nThe account is missing a payment so payment method must be updated',
        },
        '403': {
          description:
            'The customer has reached their spend cap limit and has been paused. An owner can disable the cap or raise the limit in settings.\nThe Remote Caching usage limit has been reached for this account for this billing cycle.\nRemote Caching has been disabled for this team or user. An owner can enable it in the billing settings.\nYou do not have permission to access this resource.',
        },
        '404': { description: 'The artifact was not found' },
      },
      security: [{ bearerToken: [] }],
      summary: 'Check if a cache artifact exists',
      tags: ['artifacts'],
    }),
    validator(
      'param',
      z.object({
        hash: z
          .string()
          .meta({ description: 'The artifact hash', examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      }),
    ),
    validator('query', z.object({ teamId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
