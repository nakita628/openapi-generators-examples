import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FunctionCompileRequestSchema,
  FunctionCompileResponseSchema,
  FunctionDryrunRequestSchema,
  FunctionDryrunCreateResponseSchema,
  FunctionDryrunResponseSchema,
  FunctionDeploymentRequestSchema,
  FunctionDeploymentResponseSchema,
  FunctionDeploymentResultResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ForbiddenResponse,
  ServerErrorResponse,
  ServiceUnavailableResponse,
  GatewayTimeoutResponse,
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

export const functionsHandler = new Hono()
  .post(
    '/functions/compile',
    describeRoute({
      operationId: 'compileFunction',
      summary: 'Compile a function',
      description: 'Compiles TypeScript function source code and returns the bundled JavaScript.',
      responses: {
        '200': {
          description: 'Successfully compiled the function.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FunctionCompileResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
    }),
    validator('json', toStandardSchemaV1(FunctionCompileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/dryruns',
    describeRoute({
      operationId: 'createFunctionDryrun',
      summary: 'Dry run a function',
      description:
        'Starts an asynchronous dry run for TypeScript function source code against a connection without deploying it.',
      responses: {
        '202': {
          description: 'Successfully started the dry run.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FunctionDryrunCreateResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
    }),
    validator('json', toStandardSchemaV1(FunctionDryrunRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/dryruns/:id',
    describeRoute({
      operationId: 'getFunctionDryrun',
      summary: 'Get dry run results',
      description: 'Returns the status and result of an asynchronous function dry run.',
      responses: {
        '200': {
          description: 'Successfully retrieved the dry run.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FunctionDryrunResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/deployments',
    describeRoute({
      operationId: 'createFunctionDeployment',
      summary: 'Create a function deployment',
      description:
        'Deploys a function to an existing integration. Use `type: function` to deploy submitted TypeScript\nsource code, or `type: template` to deploy a template from the provider catalog. Requires an API key with the\n`environment:deploy` scope.\n',
      responses: {
        '202': {
          description:
            'Deployment record. `status` may be any of `waiting`, `running`, `success`, or `failed`. If it is not\n`success`, poll `GET /functions/deployments/{id}` for the final status and details.\n',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FunctionDeploymentResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': {
          description:
            'The template is already deployed, or the template name is ambiguous and `function_type` is required.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.Object({
                        code: Type.Optional(
                          Type.Union([
                            Type.Literal('template_already_deployed'),
                            Type.Literal('ambiguous_function'),
                          ]),
                        ),
                        message: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': ServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
    }),
    validator('json', toStandardSchemaV1(FunctionDeploymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/deployments/:id',
    describeRoute({
      operationId: 'getFunctionDeployment',
      summary: 'Get a function deployment',
      description: 'Returns the status and result of an asynchronous function deployment.',
      responses: {
        '200': {
          description: 'Successfully retrieved the deployment.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FunctionDeploymentResultResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
