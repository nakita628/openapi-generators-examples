import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  ResourceInUseExceptionSchema,
  DescribeUserHierarchyStructureResponseSchema,
  HierarchyLevelUpdateSchema,
} from '../components'

export const userHierarchyStructureHandler = new Hono()
  .get(
    '/user-hierarchy-structure/:InstanceId',
    describeRoute({
      operationId: 'DescribeUserHierarchyStructure',
      description: 'Describes the hierarchy structure of the specified Amazon Connect instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeUserHierarchyStructureResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
    '/user-hierarchy-structure/:InstanceId',
    describeRoute({
      operationId: 'UpdateUserHierarchyStructure',
      description:
        'Updates the user hierarchy structure: add, remove, and rename user hierarchy levels.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ResourceInUseException',
          content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'InternalServiceException',
          content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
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
        HierarchyStructure: z
          .object({
            LevelOne: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level one.' }),
              )
              .exactOptional(),
            LevelTwo: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level two.' }),
              )
              .exactOptional(),
            LevelThree: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level three.' }),
              )
              .exactOptional(),
            LevelFour: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level four.' }),
              )
              .exactOptional(),
            LevelFive: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level five.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about the level hierarchy to update.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
