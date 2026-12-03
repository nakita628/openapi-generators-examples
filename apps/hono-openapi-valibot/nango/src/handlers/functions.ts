import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(FunctionCompileResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
        '503': ServiceUnavailableResponse,
        '504': GatewayTimeoutResponse,
      },
    }),
    validator('json', FunctionCompileRequestSchema),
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
          content: { 'application/json': { schema: resolver(FunctionDryrunCreateResponseSchema) } },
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
    validator('json', FunctionDryrunRequestSchema),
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
          content: { 'application/json': { schema: resolver(FunctionDryrunResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(FunctionDeploymentResponseSchema) } },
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
                v.partial(
                  v.object({
                    error: v.partial(
                      v.object({
                        code: v.picklist(['template_already_deployed', 'ambiguous_function']),
                        message: v.string(),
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
    validator('json', FunctionDeploymentRequestSchema),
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
            'application/json': { schema: resolver(FunctionDeploymentResultResponseSchema) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
