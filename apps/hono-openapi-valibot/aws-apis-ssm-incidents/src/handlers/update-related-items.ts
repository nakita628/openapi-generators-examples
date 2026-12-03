import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RelatedItemSchema,
  UpdateRelatedItemsOutputSchema,
  ItemIdentifierSchema,
} from '../components'

export const updateRelatedItemsHandler = new Hono().post(
  '/updateRelatedItems',
  describeRoute({
    operationId: 'UpdateRelatedItems',
    description: 'Add or remove related items from the related items tab of an incident record.',
    responses: {
      '204': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateRelatedItemsOutputSchema) } },
      },
      '480': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '484': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
          v.description(
            'A token that ensures that a client calls the operation only once with the specified details.',
          ),
        ),
      ),
      incidentRecordArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
          v.minCodePoints(0),
          v.maxCodePoints(1000),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
        ),
      ),
      relatedItemsUpdate: v.pipe(
        v.partial(
          v.object({
            itemToAdd: v.intersect([
              RelatedItemSchema,
              v.pipe(v.any(), v.description("Details about the related item you're adding.")),
            ]),
            itemToRemove: v.intersect([
              ItemIdentifierSchema,
              v.pipe(v.any(), v.description("Details about the related item you're deleting.")),
            ]),
          }),
        ),
        v.description("Details about the related item you're adding."),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
