import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  '[string]': type(
                    type(type({ size: 'number', 'tag?': 'string', taskDurationMs: 'number' })).or(
                      type({ message: 'string', name: 'string', 'stack?': 'string' }),
                    ),
                  ).or('null'),
                }),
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
    validator('query', type({ 'teamId?': 'string' })),
    validator('json', type({ hashes: type('string[]').describe('artifact hashes') })),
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
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'header',
      type({
        'x-artifact-client-ci?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The continuous integration or delivery environment where this artifact is downloaded.',
          ),
        'x-artifact-client-interactive?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1')
          .describe('1 if the client is an interactive shell. Otherwise 0'),
      }),
    ),
    validator(
      'json',
      type(
        type({
          'duration?': type('number').describe(
            'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
          ),
          event: type("'HIT' | 'MISS'").describe(
            'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
          ),
          hash: type('string').describe('The artifact hash'),
          sessionId: type('string').describe(
            'A UUID (universally unique identifer) for the session that generated this event.',
          ),
          source: type("'LOCAL' | 'REMOTE'").describe(
            "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
          ),
          '+': 'reject',
        }),
      ).array(),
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
                type({ status: "'disabled' | 'enabled' | 'over_limit' | 'paused'" }),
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
    validator('query', type({ 'teamId?': 'string' })),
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
    validator('param', type({ hash: type('string').describe('The artifact hash') })),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'header',
      type({
        'x-artifact-client-ci?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The continuous integration or delivery environment where this artifact is downloaded.',
          ),
        'x-artifact-client-interactive?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1')
          .describe('1 if the client is an interactive shell. Otherwise 0'),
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
                type({
                  urls: type('string[]').describe('Array of URLs where the artifact was updated'),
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
    validator('param', type({ hash: type('string').describe('The artifact hash') })),
    validator('query', type({ 'teamId?': 'string' })),
    validator(
      'header',
      type({
        'content-length': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The artifact size in bytes'),
        'x-artifact-duration?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The time taken to generate the uploaded artifact in milliseconds.'),
        'x-artifact-client-ci?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The continuous integration or delivery environment where this artifact was generated.',
          ),
        'x-artifact-client-interactive?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1')
          .describe('1 if the client is an interactive shell. Otherwise 0'),
        'x-artifact-tag?': type('string')
          .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
          .describe(
            'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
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
    validator('param', type({ hash: type('string').describe('The artifact hash') })),
    validator('query', type({ 'teamId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
