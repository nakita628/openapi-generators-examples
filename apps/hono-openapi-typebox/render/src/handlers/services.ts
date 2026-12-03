import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceListSchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.Array(Type.String())),
          type: Type.Optional(Type.Array(ServiceTypeSchema)),
          environmentId: Type.Optional(Type.Array(Type.String())),
          env: Type.Optional(Type.Array(ServiceRuntimeSchema)),
          region: Type.Optional(Type.Array(RegionSchema)),
          suspended: Type.Optional(
            Type.Array(Type.Union([Type.Literal('suspended'), Type.Literal('not_suspended')])),
          ),
          createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
          createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          ownerId: Type.Optional(Type.Array(Type.String())),
          includePreviews: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceAndDeploySchema)) },
          },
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
    validator('json', toStandardSchemaV1(ServicePOSTSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(ServicePATCHSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeployListSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.Array(DeployStatusSchema)),
          createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
          createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
          updatedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          finishedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          finishedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeploySchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          buildId: Type.Optional(
            Type.String({
              description:
                'The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.\n',
            }),
          ),
          clearCache: Type.Optional(
            Type.Union([Type.Literal('clear'), Type.Literal('do_not_clear')], {
              description:
                "If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build.",
              default: 'do_not_clear',
            }),
          ),
          commitId: Type.Optional(
            Type.String({
              description:
                "The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.\n\nNote that deploying a specific commit with this endpoint does not disable autodeploys for the service.\n\nYou can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.\n\nNot supported for cron jobs.\n",
            }),
          ),
          imageUrl: Type.Optional(
            Type.String({
              description:
                'The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.\n\nThe host, repository, and image name all must match the currently configured image for the service.\n',
            }),
          ),
          deployMode: Type.Optional(DeployModeSchema),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeploySchema)) } },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), deployId: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeploySchema)) } },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), deployId: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeploySchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          deployId: Type.String({ description: 'The ID of the deploy to roll back to' }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EnvVarWithCursorSchema))),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EnvVarWithCursorSchema))),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Union([
            Type.Object({ key: Type.String(), value: Type.String() }),
            Type.Object({
              key: Type.String(),
              generateValue: Type.Boolean({
                description:
                  'If true, Render generates a strong random value for this environment variable on creation. Cannot be combined with `value`.',
              }),
            }),
          ]),
        ),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvVarSchema)) } },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvVarSchema)) } },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AddUpdateEnvVarInputSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SecretFileWithCursorSchema))),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SecretFileWithCursorSchema))),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(Type.Object({ name: Type.String(), content: Type.String() }))),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SecretFileSchema)) },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SecretFileSchema)) },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ content: Type.Optional(Type.String()) }))),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), envVarKey: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ServiceEventWithCursorSchema))),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('artifact_fetch_failed'),
                Type.Literal('artifact_source_changed'),
                Type.Literal('autoscaling_config_changed'),
                Type.Literal('autoscaling_ended'),
                Type.Literal('autoscaling_started'),
                Type.Literal('branch_deleted'),
                Type.Literal('build_ended'),
                Type.Literal('build_started'),
                Type.Literal('commit_ignored'),
                Type.Literal('cron_job_run_ended'),
                Type.Literal('cron_job_run_started'),
                Type.Literal('deploy_ended'),
                Type.Literal('deploy_started'),
                Type.Literal('disk_created'),
                Type.Literal('disk_updated'),
                Type.Literal('disk_deleted'),
                Type.Literal('disk_snapshot_restored'),
                Type.Literal('service_disk_usage_high'),
                Type.Literal('service_disk_usage_recovered'),
                Type.Literal('image_pull_failed'),
                Type.Literal('initial_deploy_hook_ended'),
                Type.Literal('initial_deploy_hook_started'),
                Type.Literal('instance_count_changed'),
                Type.Literal('job_run_ended'),
                Type.Literal('maintenance_mode_enabled'),
                Type.Literal('maintenance_mode_uri_updated'),
                Type.Literal('maintenance_ended'),
                Type.Literal('maintenance_started'),
                Type.Literal('pipeline_minutes_exhausted'),
                Type.Literal('plan_changed'),
                Type.Literal('pre_deploy_ended'),
                Type.Literal('pre_deploy_started'),
                Type.Literal('server_available'),
                Type.Literal('server_failed'),
                Type.Literal('server_hardware_failure'),
                Type.Literal('server_restarted'),
                Type.Literal('service_resumed'),
                Type.Literal('service_suspended'),
                Type.Literal('suspender_added'),
                Type.Literal('suspender_removed'),
                Type.Literal('zero_downtime_redeploy_ended'),
                Type.Literal('zero_downtime_redeploy_started'),
                Type.Literal('auto_deploy_disabled'),
                Type.Literal('auto_deploy_enabled'),
              ]),
            ]),
          ),
          startTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
          ),
          endTime: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
          ),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(HeaderWithCursorSchema))),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          path: Type.Optional(Type.Array(Type.String())),
          name: Type.Optional(Type.Array(Type.String())),
          value: Type.Optional(Type.Array(Type.String())),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(HeaderSchema))) },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(HeaderInputSchema))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ headers: Type.Optional(HeaderSchema) })),
              ),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(HeaderInputSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), headerId: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RouteWithCursorSchema))),
            },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Array(Type.Union([Type.Literal('redirect'), Type.Literal('rewrite')])),
          ),
          source: Type.Optional(Type.Array(Type.String())),
          destination: Type.Optional(Type.Array(Type.String())),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(RouteSchema))) },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(RoutePutSchema))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RouteSchema)) } },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(RoutePostSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), routeId: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ headers: Type.Optional(RouteSchema) })),
              ),
            },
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), routeId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(RoutePatchSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CustomDomainWithCursorSchema))),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.Array(Type.String())),
          domainType: Type.Optional(Type.Union([Type.Literal('apex'), Type.Literal('subdomain')])),
          verificationStatus: Type.Optional(
            Type.Union([Type.Literal('verified'), Type.Literal('unverified')]),
          ),
          createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
          createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CustomDomainSchema))),
            },
          },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomDomainSchema)) },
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ serviceId: Type.String(), customDomainNameOrID: Type.String() }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ serviceId: Type.String(), customDomainNameOrID: Type.String() }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ serviceId: Type.String(), customDomainNameOrID: Type.String() }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ numInstances: Type.Integer({ examples: [3] }) })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          enabled: Type.Optional(Type.Boolean({ default: false })),
          min: Type.Integer({ description: 'The minimum number of instances for the service' }),
          max: Type.Integer({ description: 'The maximum number of instances for the service' }),
          criteria: Type.Object({
            cpu: Type.Object({
              enabled: Type.Optional(Type.Boolean({ default: false })),
              percentage: Type.Integer({
                description:
                  'Determines when your service will be scaled. If the average resource utilization is significantly above/below the target, we will increase/decrease the number of instances.\n',
              }),
            }),
            memory:
              Paths1services1ServiceId1autoscalingPutRequestBodyContentApplication1jsonSchemaPropertiesCriteriaPropertiesCpu,
          }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceAndDeploySchema)) },
          },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(PreviewInputSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(JobWithCursorSchema))),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('pending'),
                Type.Literal('running'),
                Type.Literal('succeeded'),
                Type.Literal('failed'),
                Type.Literal('canceled'),
              ]),
            ),
          ),
          createdBefore: Type.Optional(Type.String({ format: 'date-time' })),
          createdAfter: Type.Optional(Type.String({ format: 'date-time' })),
          startedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          startedAfter: Type.Optional(Type.String({ format: 'date-time' })),
          finishedBefore: Type.Optional(Type.String({ format: 'date-time' })),
          finishedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Paths1services1ServiceId1jobs1JobIdParameters1Schema,
                    serviceId: Type.String({ examples: ['srv-xxxxx'] }),
                    startCommand: Type.String({ examples: ["echo 'hello world'"] }),
                    planId: Type.String({ examples: ['plan-srv-004'] }),
                    status: Type.Optional(Paths1services1ServiceId1jobsGetParameters2SchemaItems),
                    createdAt: Type.String({
                      format: 'date-time',
                      examples: ['2021-07-15T07:20:05.777035-07:00'],
                    }),
                    startedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        examples: ['2021-07-15T07:20:05.777035-07:00'],
                      }),
                    ),
                    finishedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        examples: ['2021-07-15T07:20:05.777035-07:00'],
                      }),
                    ),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ startCommand: Type.String(), planId: Type.Optional(Type.String()) }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          serviceId: Type.String(),
          jobId: Type.String({
            pattern: '^job-[0-9a-z]{20}$',
            examples: ['job-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ServiceInstanceSchema))),
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OutboundIpsSchema)) },
          },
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
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
