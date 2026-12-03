import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagValueSchema,
  InternalServiceErrorSchema,
  ResourceQuotaExceededExceptionSchema,
  DuplicateResourceExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidRequestExceptionSchema,
  AccessDeniedExceptionSchema,
  CreateEventIntegrationResponseSchema,
  SourceSchema,
  ResourceNotFoundExceptionSchema,
  DeleteEventIntegrationResponseSchema,
  GetEventIntegrationResponseSchema,
  ListEventIntegrationAssociationsResponseSchema,
  ListEventIntegrationsResponseSchema,
  UpdateEventIntegrationResponseSchema,
} from '../components'

export const eventIntegrationsHandler = new Hono()
  .get(
    '/eventIntegrations',
    describeRoute({
      operationId: 'ListEventIntegrations',
      description: 'Returns a paginated list of event integrations in the account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListEventIntegrationsResponseSchema) },
          },
        },
        '480': {
          description: 'InternalServiceError',
          content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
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
  .post(
    '/eventIntegrations',
    describeRoute({
      operationId: 'CreateEventIntegration',
      description:
        'Creates an EventIntegration, given a specified name, description, and a reference to an Amazon EventBridge bus in your account and a partner event source that pushes events to that bus. No objects are created in the your account, only metadata that is persisted on the EventIntegration control plane.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateEventIntegrationResponseSchema) },
          },
        },
        '480': {
          description: 'InternalServiceError',
          content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
        },
        '481': {
          description: 'ResourceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ResourceQuotaExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'DuplicateResourceException',
          content: { 'application/json': { schema: resolver(DuplicateResourceExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '485': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the event integration.' }),
        Description: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1000)
          .meta({ description: 'The description of the event integration.' })
          .exactOptional(),
        EventFilter: z
          .object({
            Source: z
              .intersection(
                SourceSchema,
                z.any().meta({ description: 'The source of the events.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The event filter.' }),
        EventBridgeBus: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The EventBridge bus.' }),
        ClientToken: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(2048)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventIntegrations/:Name',
    describeRoute({
      operationId: 'GetEventIntegration',
      description: 'Returns information about the event integration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetEventIntegrationResponseSchema) } },
        },
        '480': {
          description: 'InternalServiceError',
          content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255),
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
  .delete(
    '/eventIntegrations/:Name',
    describeRoute({
      operationId: 'DeleteEventIntegration',
      description:
        'Deletes the specified existing event integration. If the event integration is associated with clients, the request is rejected.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteEventIntegrationResponseSchema) },
          },
        },
        '480': {
          description: 'InternalServiceError',
          content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255),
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
  .patch(
    '/eventIntegrations/:Name',
    describeRoute({
      operationId: 'UpdateEventIntegration',
      description: 'Updates the description of an event integration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateEventIntegrationResponseSchema) },
          },
        },
        '480': {
          description: 'InternalServiceError',
          content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255),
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
    validator(
      'json',
      z.object({
        Description: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1000)
          .meta({ description: 'The description of the event inegration.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventIntegrations/:Name/associations',
    describeRoute({
      operationId: 'ListEventIntegrationAssociations',
      description: 'Returns a paginated list of event integration associations in the account. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListEventIntegrationAssociationsResponseSchema),
            },
          },
        },
        '480': {
          description: 'InternalServiceError',
          content: { 'application/json': { schema: resolver(InternalServiceErrorSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255),
      }),
    ),
    validator(
      'query',
      z.object({
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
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
