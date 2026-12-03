import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  UnauthorizedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalExceptionSchema,
  ConflictingResourceUpdateExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  SQLSchema,
  DescriptionSchema,
  ActionListSchema,
  IsDisabledSchema,
  AwsIotSqlVersionSchema,
  ActionSchema,
  SqlParseExceptionSchema,
  GetTopicRuleResponseSchema,
  ListTopicRulesResponseSchema,
} from '../components'

export const rulesHandler = new Hono()
  .get(
    '/rules/:ruleName',
    describeRoute({
      operationId: 'GetTopicRule',
      description:
        '<p>Gets information about the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetTopicRule</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetTopicRuleResponseSchema) } },
        },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
  .post(
    '/rules/:ruleName',
    describeRoute({
      operationId: 'CreateTopicRule',
      description:
        '<p>Creates a rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateTopicRule</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'SqlParseException',
          content: { 'application/json': { schema: resolver(SqlParseExceptionSchema) } },
        },
        '481': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ResourceAlreadyExistsException',
          content: {
            'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ConflictingResourceUpdateException',
          content: {
            'application/json': { schema: resolver(ConflictingResourceUpdateExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
          'x-amz-tagging': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        topicRulePayload: v.pipe(
          v.partial(
            v.object({
              sql: v.intersect([
                SQLSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  ),
                ),
              ]),
              description: v.intersect([
                DescriptionSchema,
                v.pipe(v.any(), v.description('The description of the rule.')),
              ]),
              actions: v.intersect([
                ActionListSchema,
                v.pipe(v.any(), v.description('The actions associated with the rule.')),
              ]),
              ruleDisabled: v.intersect([
                IsDisabledSchema,
                v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
              ]),
              awsIotSqlVersion: v.intersect([
                AwsIotSqlVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the SQL rules engine to use when evaluating the rule.',
                  ),
                ),
              ]),
              errorAction: v.intersect([
                ActionSchema,
                v.pipe(v.any(), v.description('The action to take when an error occurs.')),
              ]),
            }),
          ),
          v.description('Describes a rule.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/:ruleName',
    describeRoute({
      operationId: 'DeleteTopicRule',
      description:
        '<p>Deletes the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteTopicRule</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'ConflictingResourceUpdateException',
          content: {
            'application/json': { schema: resolver(ConflictingResourceUpdateExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
  .patch(
    '/rules/:ruleName',
    describeRoute({
      operationId: 'ReplaceTopicRule',
      description:
        '<p>Replaces the rule. You must specify all parameters for the new rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ReplaceTopicRule</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'SqlParseException',
          content: { 'application/json': { schema: resolver(SqlParseExceptionSchema) } },
        },
        '481': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '485': {
          description: 'ConflictingResourceUpdateException',
          content: {
            'application/json': { schema: resolver(ConflictingResourceUpdateExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
        topicRulePayload: v.pipe(
          v.partial(
            v.object({
              sql: v.intersect([
                SQLSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  ),
                ),
              ]),
              description: v.intersect([
                DescriptionSchema,
                v.pipe(v.any(), v.description('The description of the rule.')),
              ]),
              actions: v.intersect([
                ActionListSchema,
                v.pipe(v.any(), v.description('The actions associated with the rule.')),
              ]),
              ruleDisabled: v.intersect([
                IsDisabledSchema,
                v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
              ]),
              awsIotSqlVersion: v.intersect([
                AwsIotSqlVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the SQL rules engine to use when evaluating the rule.',
                  ),
                ),
              ]),
              errorAction: v.intersect([
                ActionSchema,
                v.pipe(v.any(), v.description('The action to take when an error occurs.')),
              ]),
            }),
          ),
          v.description('Describes a rule.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/:ruleName/disable',
    describeRoute({
      operationId: 'DisableTopicRule',
      description:
        '<p>Disables the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DisableTopicRule</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'ConflictingResourceUpdateException',
          content: {
            'application/json': { schema: resolver(ConflictingResourceUpdateExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
  .post(
    '/rules/:ruleName/enable',
    describeRoute({
      operationId: 'EnableTopicRule',
      description:
        '<p>Enables the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">EnableTopicRule</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedException',
          content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
        },
        '484': {
          description: 'ConflictingResourceUpdateException',
          content: {
            'application/json': { schema: resolver(ConflictingResourceUpdateExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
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
  .get(
    '/rules',
    describeRoute({
      operationId: 'ListTopicRules',
      description:
        '<p>Lists the rules for the specific topic.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTopicRules</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTopicRulesResponseSchema) } },
        },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          topic: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10000),
          ),
          nextToken: v.string(),
          ruleDisabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
