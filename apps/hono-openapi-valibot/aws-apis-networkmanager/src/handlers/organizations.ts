import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ListOrganizationServiceAccessStatusResponseSchema,
  StartOrganizationServiceAccessUpdateResponseSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/service-access',
    describeRoute({
      operationId: 'ListOrganizationServiceAccessStatus',
      description:
        'Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon Web Services Organization.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListOrganizationServiceAccessStatusResponseSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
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
    '/organizations/service-access',
    describeRoute({
      operationId: 'StartOrganizationServiceAccessUpdate',
      description:
        'Enables the Network Manager service for an Amazon Web Services Organization. This can only be called by a management account within the organization. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(StartOrganizationServiceAccessUpdateResponseSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
        Action: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(50)),
          v.description(
            'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
