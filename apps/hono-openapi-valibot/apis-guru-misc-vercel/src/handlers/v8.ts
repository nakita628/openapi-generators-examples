import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.record(
                  v.string(),
                  v.nullable(
                    v.union([
                      v.object({
                        size: v.number(),
                        tag: v.optional(v.string()),
                        taskDurationMs: v.number(),
                      }),
                      v.object({
                        message: v.string(),
                        name: v.string(),
                        stack: v.optional(v.string()),
                      }),
                    ]),
                  ),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'json',
      v.object({ hashes: v.pipe(v.array(v.string()), v.description('artifact hashes')) }),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-artifact-client-ci': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The continuous integration or delivery environment where this artifact is downloaded.',
            ),
            v.metadata({ examples: ['VERCEL'] }),
          ),
          'x-artifact-client-interactive': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description('1 if the client is an interactive shell. Otherwise 0'),
            v.metadata({ examples: [0] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.array(
        v.strictObject({
          duration: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
              ),
              v.metadata({ examples: [400] }),
            ),
          ),
          event: v.pipe(
            v.picklist(['HIT', 'MISS']),
            v.description(
              'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
            ),
          ),
          hash: v.pipe(
            v.string(),
            v.description('The artifact hash'),
            v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
          ),
          sessionId: v.pipe(
            v.string(),
            v.description(
              'A UUID (universally unique identifer) for the session that generated this event.',
            ),
          ),
          source: v.pipe(
            v.picklist(['LOCAL', 'REMOTE']),
            v.description(
              "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
            ),
          ),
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
                v.object({ status: v.picklist(['disabled', 'enabled', 'over_limit', 'paused']) }),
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
    validator('query', v.partial(v.object({ teamId: v.string() }))),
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
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-artifact-client-ci': v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The continuous integration or delivery environment where this artifact is downloaded.',
            ),
            v.metadata({ examples: ['VERCEL'] }),
          ),
          'x-artifact-client-interactive': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description('1 if the client is an interactive shell. Otherwise 0'),
            v.metadata({ examples: [0] }),
          ),
        }),
      ),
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
                v.object({
                  urls: v.pipe(
                    v.array(v.string()),
                    v.description('Array of URLs where the artifact was updated'),
                    v.metadata({
                      examples: [
                        ['https://api.vercel.com/v2/now/artifact/12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
                      ],
                    }),
                  ),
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
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    validator(
      'header',
      v.object({
        'content-length': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('The artifact size in bytes'),
        ),
        'x-artifact-duration': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('The time taken to generate the uploaded artifact in milliseconds.'),
            v.metadata({ examples: [400] }),
          ),
        ),
        'x-artifact-client-ci': v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The continuous integration or delivery environment where this artifact was generated.',
            ),
            v.metadata({ examples: ['VERCEL'] }),
          ),
        ),
        'x-artifact-client-interactive': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description('1 if the client is an interactive shell. Otherwise 0'),
            v.metadata({ examples: [0] }),
          ),
        ),
        'x-artifact-tag': v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(600)),
            v.description(
              'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
            ),
            v.metadata({ examples: ['Tc0BmHvJYMIYJ62/zx87YqO0Flxk+5Ovip25NY825CQ='] }),
          ),
        ),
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
      v.object({
        hash: v.pipe(
          v.string(),
          v.description('The artifact hash'),
          v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ teamId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
