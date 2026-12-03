import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateAlertManagerDefinitionResponseSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  CreateLoggingConfigurationResponseSchema,
  CreateRuleGroupsNamespaceResponseSchema,
  TagValueSchema,
  CreateWorkspaceResponseSchema,
  DescribeAlertManagerDefinitionResponseSchema,
  DescribeLoggingConfigurationResponseSchema,
  DescribeRuleGroupsNamespaceResponseSchema,
  DescribeWorkspaceResponseSchema,
  ListRuleGroupsNamespacesResponseSchema,
  ListWorkspacesResponseSchema,
  PutAlertManagerDefinitionResponseSchema,
  PutRuleGroupsNamespaceResponseSchema,
  UpdateLoggingConfigurationResponseSchema,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/:workspaceId/alertmanager/definition',
    describeRoute({
      operationId: 'DescribeAlertManagerDefinition',
      description: 'Describes an alert manager definition.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeAlertManagerDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId/alertmanager/definition',
    describeRoute({
      operationId: 'PutAlertManagerDefinition',
      description: 'Update an alert manager definition.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(PutAlertManagerDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '486': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The alert manager definition data.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/alertmanager/definition',
    describeRoute({
      operationId: 'CreateAlertManagerDefinition',
      description: 'Create an alert manager definition.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateAlertManagerDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '486': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The alert manager definition data.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/alertmanager/definition',
    describeRoute({
      operationId: 'DeleteAlertManagerDefinition',
      description: 'Deletes an alert manager definition.',
      responses: {
        '202': { description: 'Success' },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/logging',
    describeRoute({
      operationId: 'DescribeLoggingConfiguration',
      description: 'Describes logging configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeLoggingConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId/logging',
    describeRoute({
      operationId: 'UpdateLoggingConfiguration',
      description: 'Update logging configuration.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateLoggingConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        logGroupArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
            ),
          ),
          v.description(
            'The ARN of the CW log group to which the vended log data will be published.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/logging',
    describeRoute({
      operationId: 'CreateLoggingConfiguration',
      description: 'Create logging configuration.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateLoggingConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        logGroupArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
            ),
          ),
          v.description(
            'The ARN of the CW log group to which the vended log data will be published.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/logging',
    describeRoute({
      operationId: 'DeleteLoggingConfiguration',
      description: 'Delete logging configuration.',
      responses: {
        '202': { description: 'Success' },
        '480': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/rulegroupsnamespaces',
    describeRoute({
      operationId: 'ListRuleGroupsNamespaces',
      description: 'Lists rule groups namespaces.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListRuleGroupsNamespacesResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          name: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('The namespace name that the rule group belong to.'),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description('A token used to access the next page in a paginated result set.'),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/rulegroupsnamespaces',
    describeRoute({
      operationId: 'CreateRuleGroupsNamespace',
      description: 'Create a rule group namespace.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateRuleGroupsNamespaceResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '486': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The rule groups namespace data.')),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The list of tags assigned to the resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces',
    describeRoute({
      operationId: 'ListWorkspaces',
      description: 'Lists all AMP workspaces, including workspaces being created or deleted.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListWorkspacesResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          alias: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description('A token used to access the next page in a paginated result set.'),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces',
    describeRoute({
      operationId: 'CreateWorkspace',
      description: 'Creates a new AMP workspace.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateWorkspaceResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '485': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          alias: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
          tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The list of tags assigned to the resource.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    describeRoute({
      operationId: 'DescribeRuleGroupsNamespace',
      description: 'Describe a rule groups namespace.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeRuleGroupsNamespaceResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    describeRoute({
      operationId: 'PutRuleGroupsNamespace',
      description: 'Update a rule groups namespace.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(PutRuleGroupsNamespaceResponseSchema) },
          },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '486': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The rule groups namespace data.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    describeRoute({
      operationId: 'DeleteRuleGroupsNamespace',
      description: 'Delete a rule groups namespace.',
      responses: {
        '202': { description: 'Success' },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId',
    describeRoute({
      operationId: 'DescribeWorkspace',
      description: 'Describes an existing AMP workspace.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeWorkspaceResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId',
    describeRoute({
      operationId: 'DeleteWorkspace',
      description: 'Deletes an AMP workspace.',
      responses: {
        '202': { description: 'Success' },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/alias',
    describeRoute({
      operationId: 'UpdateWorkspaceAlias',
      description: 'Updates an AMP workspace alias.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '486': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          alias: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
