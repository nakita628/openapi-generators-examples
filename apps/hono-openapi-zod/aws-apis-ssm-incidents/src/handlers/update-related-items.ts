import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token that ensures that a client calls the operation only once with the specified details.',
        })
        .exactOptional(),
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident record that contains the related items that you update.',
        }),
      relatedItemsUpdate: z
        .object({
          itemToAdd: z
            .intersection(
              RelatedItemSchema,
              z.any().meta({ description: "Details about the related item you're adding." }),
            )
            .exactOptional(),
          itemToRemove: z
            .intersection(
              ItemIdentifierSchema,
              z.any().meta({ description: "Details about the related item you're deleting." }),
            )
            .exactOptional(),
        })
        .meta({ description: "Details about the related item you're adding." }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
