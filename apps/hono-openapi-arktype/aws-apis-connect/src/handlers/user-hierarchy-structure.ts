import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator(
      'param',
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator(
      'param',
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        HierarchyStructure: type({
          'LevelOne?': type(HierarchyLevelUpdateSchema).and(
            type('unknown').describe('The update for level one.'),
          ),
          'LevelTwo?': type(HierarchyLevelUpdateSchema).and(
            type('unknown').describe('The update for level two.'),
          ),
          'LevelThree?': type(HierarchyLevelUpdateSchema).and(
            type('unknown').describe('The update for level three.'),
          ),
          'LevelFour?': type(HierarchyLevelUpdateSchema).and(
            type('unknown').describe('The update for level four.'),
          ),
          'LevelFive?': type(HierarchyLevelUpdateSchema).and(
            type('unknown').describe('The update for level five.'),
          ),
        }).describe('Contains information about the level hierarchy to update.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
