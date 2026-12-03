import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidAccessExceptionSchema,
  DescribeOrganizationConfigurationResponseSchema,
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
} from '../components'

export const organizationHandler = new Hono()
  .get(
    '/organization/configuration',
    describeRoute({
      operationId: 'DescribeOrganizationConfiguration',
      description:
        'Returns information about the Organizations configuration for Security Hub. Can only be called from a Security Hub administrator account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeOrganizationConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'InvalidAccessException',
          content: { 'application/json': { schema: resolver(InvalidAccessExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/configuration',
    describeRoute({
      operationId: 'UpdateOrganizationConfiguration',
      description:
        'Used to update the configuration related to Organizations. Can only be called from a Security Hub administrator account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateOrganizationConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'InvalidAccessException',
          content: { 'application/json': { schema: resolver(InvalidAccessExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      v.object({
        AutoEnable: v.pipe(
          v.boolean(),
          v.description(
            '<p>Whether to automatically enable Security Hub for new accounts in the organization.</p> <p>By default, this is <code>false</code>, and new accounts are not added automatically.</p> <p>To automatically enable Security Hub for new accounts, set this to <code>true</code>.</p>',
          ),
        ),
        AutoEnableStandards: v.optional(
          v.pipe(
            v.picklist(['NONE', 'DEFAULT']),
            v.description(
              '<p>Whether to automatically enable Security Hub <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-enable-disable.html">default standards</a> for new member accounts in the organization.</p> <p>By default, this parameter is equal to <code>DEFAULT</code>, and new member accounts are automatically enabled with default Security Hub standards.</p> <p>To opt out of enabling default standards for new member accounts, set this parameter equal to <code>NONE</code>.</p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/admin/disable',
    describeRoute({
      operationId: 'DisableOrganizationAdminAccount',
      description:
        'Disables a Security Hub administrator account. Can only be called by the organization management account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DisableOrganizationAdminAccountResponseSchema) },
          },
        },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'InvalidAccessException',
          content: { 'application/json': { schema: resolver(InvalidAccessExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      v.object({
        AdminAccountId: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description(
            'The Amazon Web Services account identifier of the Security Hub administrator account.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/admin/enable',
    describeRoute({
      operationId: 'EnableOrganizationAdminAccount',
      description:
        'Designates the Security Hub administrator account for an organization. Can only be called by the organization management account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(EnableOrganizationAdminAccountResponseSchema) },
          },
        },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'InvalidAccessException',
          content: { 'application/json': { schema: resolver(InvalidAccessExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      v.object({
        AdminAccountId: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/)),
          v.description(
            'The Amazon Web Services account identifier of the account to designate as the Security Hub administrator account.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organization/admin',
    describeRoute({
      operationId: 'ListOrganizationAdminAccounts',
      description:
        'Lists the Security Hub administrator accounts. Can only be called by the organization management account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListOrganizationAdminAccountsResponseSchema) },
          },
        },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'InvalidAccessException',
          content: { 'application/json': { schema: resolver(InvalidAccessExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          MaxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10),
          ),
          NextToken: v.string(),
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
