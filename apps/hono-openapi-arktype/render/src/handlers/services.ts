import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ServiceSchema,
  DeployListSchema,
  ServiceAndDeploySchema,
  ServiceListSchema,
  ServicePOSTSchema,
  ServicePATCHSchema,
  AddUpdateEnvVarInputSchema,
  PreviewInputSchema,
  HeaderSchema,
  HeaderInputSchema,
  RouteSchema,
  HeaderWithCursorSchema,
  RouteWithCursorSchema,
  RoutePostSchema,
  RoutePatchSchema,
  RoutePutSchema,
  ServiceTypeSchema,
  ServiceRuntimeSchema,
  RegionSchema,
  DeployStatusSchema,
  DeploySchema,
  EnvVarSchema,
  EnvVarWithCursorSchema,
  CustomDomainWithCursorSchema,
  CustomDomainSchema,
  DeployModeSchema,
  SecretFileSchema,
  SecretFileWithCursorSchema,
  ServiceEventWithCursorSchema,
  JobWithCursorSchema,
  ServiceInstanceSchema,
  OutboundIpsSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _402PaymentRequiredResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _409ConflictResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    describeRoute({
      summary: 'List services',
      description:
        'List services matching the provided filters. If no filters are provided, returns all services you have permissions to view.\n',
      operationId: 'list-services',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ServiceListSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      type({
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ServiceTypeSchema).array(),
        ),
        'environmentId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'env?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ServiceRuntimeSchema).array(),
        ),
        'region?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegionSchema).array(),
        ),
        'suspended?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'suspended' | 'not_suspended'").array(),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includePreviews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services',
    describeRoute({
      summary: 'Create service',
      description:
        'Creates a new Render service in the specified workspace with the specified configuration.\n\n400 with `code: build_source_region_mismatch` if `buildSourceId` names a git-backed\nBuild Source in a different region than the service.\n',
      operationId: 'create-service',
      tags: ['Services'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(ServiceAndDeploySchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '402': _402PaymentRequiredResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '409': _409ConflictResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', ServicePOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId',
    describeRoute({
      summary: 'Retrieve service',
      description: 'Retrieve the service with the provided ID.\n',
      operationId: 'retrieve-service',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId',
    describeRoute({
      summary: 'Delete service',
      description: 'Delete the service with the provided ID.\n',
      operationId: 'delete-service',
      tags: ['Services'],
      responses: {
        '204': { description: 'Service deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/services/:serviceId',
    describeRoute({
      summary: 'Update service',
      description:
        'Update the service with the provided ID.\n\n400 with `code: build_source_region_mismatch` if `buildSourceId` names a git-backed\nBuild Source in a different region than the service.\n',
      operationId: 'update-service',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '402': _402PaymentRequiredResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '409': _409ConflictResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator('json', ServicePATCHSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/cache/purge',
    describeRoute({
      summary: 'Purge Web Service Cache',
      description: 'Trigger cache purge for the web service if caching is enabled.\n',
      operationId: 'purge-cache',
      tags: ['Services'],
      responses: {
        '202': { description: 'Cache purge request accepted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '409': _409ConflictResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/deploys',
    describeRoute({
      summary: 'List deploys',
      description:
        'List deploys matching the provided filters. If no filters are provided, all deploys for the service are returned.\n',
      operationId: 'list-deploys',
      tags: ['Deploys'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeployListSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'query',
      type({
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DeployStatusSchema).array(),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'finishedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'finishedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/deploys',
    describeRoute({
      summary: 'Trigger deploy',
      description: 'Trigger a deploy for the service with the provided ID.\n',
      operationId: 'create-deploy',
      tags: ['Deploys'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(DeploySchema) } },
        },
        '202': { description: 'Queued' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '409': _409ConflictResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'json',
      type({
        'buildId?': type('string').describe(
          'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
        ),
        'clearCache?': type("'clear' | 'do_not_clear'").describe(
          "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
        ),
        'commitId?': type('string').describe(
          "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
        ),
        'imageUrl?': type('string').describe(
          'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
        ),
        'deployMode?': DeployModeSchema.describe(
          'Deployment mode controlling build and deploy behavior.\n\nDefaults to `build_and_deploy` when not specified.\n\n**Validation:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/deploys/:deployId',
    describeRoute({
      summary: 'Retrieve deploy',
      description: 'Retrieve the details of a particular deploy for a particular service.\n',
      operationId: 'retrieve-deploy',
      tags: ['Deploys'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeploySchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', deployId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/deploys/:deployId/cancel',
    describeRoute({
      summary: 'Cancel deploy',
      description: 'Cancel an in-progress deploy for a service.\n\nNot supported for cron jobs.\n',
      operationId: 'cancel-deploy',
      tags: ['Deploys'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeploySchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', deployId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/rollback',
    describeRoute({
      summary: 'Roll back deploy',
      description:
        'Trigger a rollback to a previous deploy of the specified service.\n\nTriggering a rollback with this endpoint does not disable autodeploys for the service. This means an autodeploy might restore changes you had intentionally rolled back.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n',
      operationId: 'rollback-deploy',
      tags: ['Deploys'],
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DeploySchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'json',
      type({ deployId: type('string').describe('The ID of the deploy to roll back to') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/env-vars',
    describeRoute({
      summary: 'List environment variables',
      description: 'List all environment variables for the service with the provided ID.\n',
      operationId: 'get-env-vars-for-service',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(EnvVarWithCursorSchema).array()) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/env-vars',
    describeRoute({
      summary: 'Update environment variables',
      description:
        'Replace all environment variables for a service with the provided list of environment variables.',
      operationId: 'update-env-vars-for-service',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(EnvVarWithCursorSchema).array()) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'json',
      type(
        type(type({ key: 'string', value: 'string' })).or(
          type({
            key: 'string',
            generateValue: type('boolean').describe(
              'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
            ),
          }),
        ),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/env-vars/:envVarKey',
    describeRoute({
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable for a particular service.\n\nThis only applies to environment variables set directly on the service, not to environment variables in a linked environment group.\n',
      operationId: 'retrieve-env-var',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvVarSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/env-vars/:envVarKey',
    describeRoute({
      summary: 'Add or update environment variable',
      description:
        'Add or update a particular environment variable for a particular service.\n\nThis only applies to environment variables set directly on the service, not to environment variables in a linked environment group.\n',
      operationId: 'update-env-var',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EnvVarSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', envVarKey: 'string' })),
    validator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/env-vars/:envVarKey',
    describeRoute({
      summary: 'Delete environment variable',
      description:
        'Delete a particular environment variable from a particular service.\n\nThis only applies to environment variables set directly on the service, not to environment variables in a linked environment group.\n',
      operationId: 'delete-env-var',
      tags: ['Services'],
      responses: {
        '204': { description: 'Environment variable deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/secret-files',
    describeRoute({
      summary: 'List secret files',
      description: 'List all secret files for the service with the provided ID.\n',
      operationId: 'list-secret-files-for-service',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(SecretFileWithCursorSchema).array()) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/secret-files',
    describeRoute({
      summary: 'Update secret files',
      description:
        "Replace all secret files for a service with the provided list of secret files.\n\n**Any of the service's existing secret files not included in this request will be deleted.**\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n",
      operationId: 'update-secret-files-for-service',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(SecretFileWithCursorSchema).array()) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator('json', type(type({ name: 'string', content: 'string' })).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/secret-files/:envVarKey',
    describeRoute({
      summary: 'Retrieve secret file',
      description:
        'Retrieve a particular secret file for a particular service.\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n',
      operationId: 'retrieve-secret-file',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SecretFileSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/secret-files/:envVarKey',
    describeRoute({
      summary: 'Add or update secret file',
      description:
        'Add or update a particular secret file for a particular service.\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n',
      operationId: 'add-or-update-secret-file',
      tags: ['Services'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(SecretFileSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', envVarKey: 'string' })),
    validator('json', type({ 'content?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/secret-files/:envVarKey',
    describeRoute({
      summary: 'Delete secret file',
      description:
        'Delete a particular secret file from a particular service.\n\nThis only applies to secret files set directly on the service, not to secret files in a linked environment group.\n',
      operationId: 'delete-secret-file',
      tags: ['Services'],
      responses: {
        '204': { description: 'Secret file deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', envVarKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/events',
    describeRoute({
      tags: ['Services'],
      summary: 'List events',
      description: 'List recent events that occurred for the service with the provided ID.',
      operationId: 'list-events',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(type(ServiceEventWithCursorSchema).array()) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'query',
      type({
        'type?': type.enumerated(
          'artifact_fetch_failed',
          'artifact_source_changed',
          'autoscaling_config_changed',
          'autoscaling_ended',
          'autoscaling_started',
          'branch_deleted',
          'build_ended',
          'build_started',
          'commit_ignored',
          'cron_job_run_ended',
          'cron_job_run_started',
          'deploy_ended',
          'deploy_started',
          'disk_created',
          'disk_updated',
          'disk_deleted',
          'disk_snapshot_restored',
          'service_disk_usage_high',
          'service_disk_usage_recovered',
          'image_pull_failed',
          'initial_deploy_hook_ended',
          'initial_deploy_hook_started',
          'instance_count_changed',
          'job_run_ended',
          'maintenance_mode_enabled',
          'maintenance_mode_uri_updated',
          'maintenance_ended',
          'maintenance_started',
          'pipeline_minutes_exhausted',
          'plan_changed',
          'pre_deploy_ended',
          'pre_deploy_started',
          'server_available',
          'server_failed',
          'server_hardware_failure',
          'server_restarted',
          'service_resumed',
          'service_suspended',
          'suspender_added',
          'suspender_removed',
          'zero_downtime_redeploy_ended',
          'zero_downtime_redeploy_started',
          'auto_deploy_disabled',
          'auto_deploy_enabled',
        ),
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/headers',
    describeRoute({
      summary: 'List header rules',
      description:
        "List a particular service's response header rules that match the provided filters. If no filters are provided, all rules for the service are returned.\n",
      operationId: 'list-headers',
      tags: ['Services - Headers'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(HeaderWithCursorSchema).array()) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'query',
      type({
        'path?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'value?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/headers',
    describeRoute({
      summary: 'Replace header rules',
      description:
        "Replace all header rules for a particular service with the provided list.\n\n**This deletes all existing header rules for the service that aren't included in the request.**\n",
      operationId: 'update-headers',
      tags: ['Services - Headers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(HeaderSchema).array()) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator('json', type(HeaderInputSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/headers',
    describeRoute({
      summary: 'Add header rule',
      description: 'Add a response header rule to the service with the provided ID.\n',
      operationId: 'add-headers',
      tags: ['Services - Headers'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(type({ 'headers?': HeaderSchema })) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator('json', HeaderInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/headers/:headerId',
    describeRoute({
      summary: 'Delete header rule',
      description: 'Delete a particular response header rule for a particular service.\n',
      operationId: 'delete-header',
      tags: ['Services - Headers'],
      responses: {
        '204': { description: 'Header deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', headerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/routes',
    describeRoute({
      summary: 'List redirect/rewrite rules',
      description:
        "List a particular service's redirect/rewrite rules that match the provided filters. If no filters are provided, all rules for the service are returned.\n",
      operationId: 'list-routes',
      tags: ['Services - Routes'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(RouteWithCursorSchema).array()) },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'query',
      type({
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'redirect' | 'rewrite'").array(),
        ),
        'source?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'destination?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/routes',
    describeRoute({
      summary: 'Update redirect/rewrite rules',
      description:
        "Replace all redirect/rewrite rules for a particular service with the provided list.\n\n**This deletes all existing redirect/rewrite rules for the service that aren't included in the request.**\n\nRule priority is assigned according to list order (the first rule in the list has the highest priority).\n",
      operationId: 'put-routes',
      tags: ['Services - Routes'],
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(type(RouteSchema).array()) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator('json', type(RoutePutSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/routes',
    describeRoute({
      summary: 'Add redirect/rewrite rules',
      description: 'Add redirect/rewrite rules to the service with the provided ID.\n',
      operationId: 'add-route',
      tags: ['Services - Routes'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(RouteSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator('json', RoutePostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/routes/:routeId',
    describeRoute({
      summary: 'Delete redirect/rewrite rule',
      description: 'Delete a particular redirect/rewrite rule for a particular service.\n',
      operationId: 'delete-route',
      tags: ['Services - Routes'],
      responses: {
        '204': { description: 'Route deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', routeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/services/:serviceId/routes/:routeId',
    describeRoute({
      summary: 'Update redirect/rewrite rule priority',
      description:
        "Update the priority for a particular redirect/rewrite rule.\n\nTo apply redirect/rewrite rules to an incoming request, Render starts from the rule with priority `0` and applies the first encountered rule that matches the request's path (if any).\n\nRender increments the priority of other rules by `1` as necessary to make space for the updated rule.\n",
      operationId: 'patch-route',
      tags: ['Services - Routes'],
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(type({ 'headers?': RouteSchema })) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', routeId: 'string' })),
    validator('json', RoutePatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/custom-domains',
    describeRoute({
      summary: 'List custom domains',
      description:
        "List a particular service's custom domains that match the provided filters. If no filters are provided, all custom domains for the service are returned.\n",
      operationId: 'list-custom-domains',
      tags: ['Custom Domains'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(CustomDomainWithCursorSchema).array()) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'domainType?': "'apex' | 'subdomain'",
        'verificationStatus?': "'verified' | 'unverified'",
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/custom-domains',
    describeRoute({
      summary: 'Add custom domain',
      description: 'Add a custom domain to the service with the provided ID.\n',
      operationId: 'create-custom-domain',
      tags: ['Custom Domains'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(type(CustomDomainSchema).array()) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '402': _402PaymentRequiredResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '409': _409ConflictResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator('json', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/custom-domains/:customDomainNameOrID',
    describeRoute({
      summary: 'Retrieve custom domain',
      description: 'Retrieve a particular custom domain for a particular service.\n',
      operationId: 'retrieve-custom-domain',
      tags: ['Custom Domains'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CustomDomainSchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', customDomainNameOrID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/custom-domains/:customDomainNameOrID',
    describeRoute({
      summary: 'Delete custom domain',
      description:
        'Delete a custom domain for a service given the service id and custom domain id or name.\n',
      operationId: 'delete-custom-domain',
      tags: ['Custom Domains'],
      responses: {
        '204': { description: 'Custom domain deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', customDomainNameOrID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/custom-domains/:customDomainNameOrID/verify',
    describeRoute({
      summary: 'Verify DNS configuration',
      description: 'Verify the DNS configuration for a custom domain.\n',
      operationId: 'refresh-custom-domain',
      tags: ['Custom Domains'],
      responses: {
        '202': { description: 'Custom domain verification triggered' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string', customDomainNameOrID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/suspend',
    describeRoute({
      summary: 'Suspend service',
      description: 'Suspend the service with the provided ID.\n',
      operationId: 'suspend-service',
      tags: ['Services'],
      responses: {
        '202': { description: 'Service suspended successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/resume',
    describeRoute({
      summary: 'Resume service',
      description: "Resume the service with the provided ID (if it's currently suspended).\n",
      operationId: 'resume-service',
      tags: ['Services'],
      responses: {
        '202': { description: 'Service resumed successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/restart',
    describeRoute({
      summary: 'Restart service',
      description: 'Restart the service with the provided ID.\n\nNot supported for cron jobs.\n',
      operationId: 'restart-service',
      tags: ['Services'],
      responses: {
        '200': { description: 'Service restarted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/scale',
    describeRoute({
      summary: 'Scale instance count',
      description:
        '[Scale](https://render.com/docs/scaling#manual-scaling) the service with the provided ID to a fixed number of instances.\n\nRender ignores this value as long as autoscaling is enabled for the service.\n',
      operationId: 'scale-service',
      tags: ['Services'],
      responses: {
        '202': { description: 'Service scaled successfully' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator('json', type({ numInstances: 'number.integer' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:serviceId/autoscaling',
    describeRoute({
      summary: 'Update autoscaling config',
      description:
        'Update the [autoscaling](https://render.com/docs/scaling#autoscaling) config for the service with the provided ID.\n',
      operationId: 'autoscale-service',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'Autoscaling configuration updated',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1services~1{serviceId}~1autoscaling/put/requestBody/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'json',
      type({
        enabled: 'boolean',
        min: type('number.integer').describe('The minimum number of instances for the service'),
        max: type('number.integer').describe('The maximum number of instances for the service'),
        criteria: type({
          cpu: type({
            enabled: 'boolean',
            percentage: type('number.integer').describe(
              'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
            ),
          }),
          memory:
            Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:serviceId/autoscaling',
    describeRoute({
      summary: 'Delete autoscaling config',
      description: 'Delete the autoscaling config for a service given the service id.\n',
      operationId: 'delete-autoscaling-config',
      tags: ['Services'],
      responses: {
        '204': { description: 'Autoscaling config deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/preview',
    describeRoute({
      summary: 'Create service preview (image-backed)',
      description:
        "Create a preview instance for an image-backed service. The preview uses the settings of the base service (referenced by `serviceId`), except settings overridden via provided parameters.\n\nView all active previews from your service's Previews tab in the Render Dashboard.\n\nNote that you can't create previews for Git-backed services using the Render API.\n",
      operationId: 'preview-service',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(ServiceAndDeploySchema) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator('json', PreviewInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/jobs',
    describeRoute({
      summary: 'List jobs',
      description:
        'List jobs for the provided service that match the provided filters. If no filters are provided, all jobs for the service are returned.\n',
      operationId: 'list-job',
      tags: ['One-Off Jobs'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(JobWithCursorSchema).array()) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Defaults to 20'),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending' | 'running' | 'succeeded' | 'failed' | 'canceled'").array(),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'startedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'startedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'finishedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'finishedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/jobs',
    describeRoute({
      summary: 'Create job',
      description:
        'Create a one-off job using the provided service. For details, see [One-Off Jobs](https://render.com/docs/one-off-jobs).\n',
      operationId: 'post-job',
      tags: ['One-Off Jobs'],
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
                  serviceId: 'string',
                  startCommand: 'string',
                  planId: 'string',
                  'status?': Paths1services1ServiceId1jobsGetParameters2SchemaItems,
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'startedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'finishedAt?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                }),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    validator('json', type({ startCommand: 'string', 'planId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/jobs/:jobId',
    describeRoute({
      summary: 'Retrieve job',
      description: 'Retrieve the details of a particular one-off job for a particular service.\n',
      operationId: 'retrieve-job',
      tags: ['One-Off Jobs'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1services~1{serviceId}~1jobs/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      type({ serviceId: 'string', jobId: type('string').and(/^job-[0-9a-z]{20}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/services/:serviceId/jobs/:jobId/cancel',
    describeRoute({
      summary: 'Cancel running job',
      description: 'Cancel a particular one-off job for a particular service.\n',
      operationId: 'cancel-job',
      tags: ['One-Off Jobs'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1services~1{serviceId}~1jobs/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/instances',
    describeRoute({
      summary: 'List instances',
      description: 'List instances for the provided service.',
      operationId: 'list-instances',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ServiceInstanceSchema).array()) },
          },
        },
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:serviceId/outbound-ips',
    describeRoute({
      summary: 'Retrieve service outbound IPs',
      description:
        "Retrieve the IP addresses the service's outbound traffic originates from.\n\nA service uses either a dedicated IP set that applies to it, or the shared Render IPs for its region.\n",
      operationId: 'retrieve-service-outbound-ips',
      tags: ['Services'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(OutboundIpsSchema) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
