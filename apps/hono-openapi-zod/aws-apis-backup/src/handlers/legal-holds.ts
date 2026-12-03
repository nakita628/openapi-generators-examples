import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CancelLegalHoldOutputSchema,
  InvalidParameterValueExceptionSchema,
  InvalidResourceStateExceptionSchema,
  MissingParameterValueExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  CreateLegalHoldOutputSchema,
  VaultNamesSchema,
  ResourceIdentifiersSchema,
  DateRangeSchema,
  GetLegalHoldOutputSchema,
  ListLegalHoldsOutputSchema,
  ListRecoveryPointsByLegalHoldOutputSchema,
} from '../components'

export const legalHoldsHandler = new Hono()
  .delete(
    '/legal-holds/:legalHoldId#cancelDescription',
    describeRoute({
      operationId: 'CancelLegalHold',
      description:
        'This action removes the specified legal hold on a recovery point. This action can only be performed by a user with sufficient permissions.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CancelLegalHoldOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidResourceStateException',
          content: {
            'application/json': { schema: resolver(InvalidResourceStateExceptionSchema) },
          },
        },
        '482': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ legalHoldId: z.string() })),
    validator(
      'query',
      z.object({
        cancelDescription: z.string(),
        retainRecordInDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal-holds/',
    describeRoute({
      operationId: 'ListLegalHolds',
      description: 'This action returns metadata about active and previous legal holds.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListLegalHoldsOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal-holds/',
    describeRoute({
      operationId: 'CreateLegalHold',
      description:
        'This action creates a legal hold on a recovery point (backup). A legal hold is a restraint on altering or deleting a backup until an authorized user cancels the legal hold. Any actions to delete or disassociate a recovery point will fail with an error if one or more active legal holds are on the recovery point.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateLegalHoldOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        Title: z.string().meta({ description: 'This is the string title of the legal hold.' }),
        Description: z
          .string()
          .meta({ description: 'This is the string description of the legal hold.' }),
        IdempotencyToken: z
          .string()
          .meta({
            description:
              'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
          })
          .exactOptional(),
        RecoveryPointSelection: z
          .object({
            VaultNames: z
              .intersection(
                VaultNamesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'These are the names of the vaults in which the selected recovery points are contained.',
                  }),
              )
              .exactOptional(),
            ResourceIdentifiers: z
              .intersection(
                ResourceIdentifiersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'These are the resources included in the resource selection (including type of resources and vaults).',
                  }),
              )
              .exactOptional(),
            DateRange: DateRangeSchema.exactOptional(),
          })
          .meta({
            description:
              'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal-holds/:legalHoldId/',
    describeRoute({
      operationId: 'GetLegalHold',
      description:
        'This action returns details for a specified legal hold. The details are the body of a legal hold in JSON format, in addition to metadata.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetLegalHoldOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ legalHoldId: z.string() })),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal-holds/:legalHoldId/recovery-points',
    describeRoute({
      operationId: 'ListRecoveryPointsByLegalHold',
      description:
        'This action returns recovery point ARNs (Amazon Resource Names) of the specified legal hold.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListRecoveryPointsByLegalHoldOutputSchema) },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'MissingParameterValueException',
          content: {
            'application/json': { schema: resolver(MissingParameterValueExceptionSchema) },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ legalHoldId: z.string() })),
    validator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
