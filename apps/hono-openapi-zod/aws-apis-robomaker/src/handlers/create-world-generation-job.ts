import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ServiceUnavailableExceptionSchema,
  CreateWorldGenerationJobResponseSchema,
  FloorplanCountSchema,
  InteriorCountPerFloorplanSchema,
} from '../components'

export const createWorldGenerationJobHandler = new Hono().post(
  '/createWorldGenerationJob',
  describeRoute({
    operationId: 'CreateWorldGenerationJob',
    description: 'Creates worlds using the specified template.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateWorldGenerationJobResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '486': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      clientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9_\-=]*/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        })
        .exactOptional(),
      template: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({
          description:
            'The Amazon Resource Name (arn) of the world template describing the worlds you want to create.',
        }),
      worldCount: z
        .object({
          floorplanCount: z
            .intersection(
              FloorplanCountSchema,
              z.any().meta({ description: 'The number of unique floorplans.' }),
            )
            .exactOptional(),
          interiorCountPerFloorplan: z
            .intersection(
              InteriorCountPerFloorplanSchema,
              z.any().meta({ description: 'The number of unique interiors per floorplan.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>The number of worlds that will be created. You can configure the number of unique floorplans and the number of unique interiors for each floor plan. For example, if you want 1 world with 20 unique interiors, you set <code>floorplanCount = 1</code> and <code>interiorCountPerFloorplan = 20</code>. This will result in 20 worlds (<code>floorplanCount</code> * <code>interiorCountPerFloorplan)</code>. </p> <p>If you set <code>floorplanCount = 4</code> and <code>interiorCountPerFloorplan = 5</code>, there will be 20 worlds with 5 unique floor plans. </p>',
        }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world generator job.',
        })
        .exactOptional(),
      worldTags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the generated worlds.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
