import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  UnauthorizedClientExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  BadRequestExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottledClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ServiceFailureExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ConflictExceptionSchema,
  CreateSipRuleResponseSchema,
  SipRuleTargetApplicationSchema,
  GetSipRuleResponseSchema,
  ListSipRulesResponseSchema,
  UpdateSipRuleResponseSchema,
} from '../components'

export const sipRulesHandler = new Hono()
  .get(
    '/sip-rules',
    describeRoute({
      operationId: 'ListSipRules',
      description: "Lists the SIP rules under the administrator's AWS account.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListSipRulesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'sip-media-application': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/.*\S.*/)),
          ),
          'max-results': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(99),
              ),
          ),
          'next-token': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 65535, {
                expected: 'a string of at most 65535 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sip-rules',
    describeRoute({
      operationId: 'CreateSipRule',
      description:
        'Creates a SIP rule which can be used to run a SIP media application as a target for a specific trigger type.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateSipRuleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the SIP rule.' }),
          TriggerType: Schema.Literals(['ToPhoneNumber', 'RequestUriHostname']).annotate({
            description:
              'The type of trigger assigned to the SIP rule in <code>TriggerValue</code>, currently <code>RequestUriHostname</code> or <code>ToPhoneNumber</code>.',
          }),
          TriggerValue: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description:
              'If <code>TriggerType</code> is <code>RequestUriHostname</code>, the value can be the outbound host name of an Amazon Chime Voice Connector. If <code>TriggerType</code> is <code>ToPhoneNumber</code>, the value can be a customer-owned phone number in the E164 format. The <code>SipMediaApplication</code> specified in the <code>SipRule</code> is triggered if the request URI in an incoming SIP request matches the <code>RequestUriHostname</code>, or if the <code>To</code> header in the incoming SIP request matches the <code>ToPhoneNumber</code> value.',
          }),
          Disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enables or disables a rule. You must disable rules before you can delete them.',
            }),
          ),
          TargetApplications: Schema.Array(SipRuleTargetApplicationSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(25))
            .annotate({
              description:
                'List of SIP media applications with priority and AWS Region. Only one SIP application per AWS Region can be used.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sip-rules/:sipRuleId',
    describeRoute({
      operationId: 'GetSipRule',
      description:
        'Retrieves the details of a SIP rule, such as the rule ID, name, triggers, and target endpoints.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetSipRuleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sipRuleId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sip-rules/:sipRuleId',
    describeRoute({
      operationId: 'UpdateSipRule',
      description: 'Updates the details of the specified SIP rule.',
      responses: {
        '202': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateSipRuleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sipRuleId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The new name for the specified SIP rule.' }),
          Disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The new value specified to indicate whether the rule is disabled.',
            }),
          ),
          TargetApplications: Schema.optionalKey(
            Schema.Array(SipRuleTargetApplicationSchema)
              .check(Schema.isMinLength(1), Schema.isMaxLength(25))
              .annotate({ description: 'The new value of the list of target applications.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sip-rules/:sipRuleId',
    describeRoute({
      operationId: 'DeleteSipRule',
      description: 'Deletes a SIP rule. You must disable a SIP rule before you can delete it.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ForbiddenExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'BadRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sipRuleId: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
