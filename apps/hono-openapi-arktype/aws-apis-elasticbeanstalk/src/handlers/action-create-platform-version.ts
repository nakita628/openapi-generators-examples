import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InsufficientPrivilegesExceptionSchema,
  ElasticBeanstalkServiceExceptionSchema,
  TagSchema,
  S3BucketSchema,
  S3KeySchema,
  ConfigurationOptionSettingSchema,
  CreatePlatformVersionResultSchema,
  TooManyPlatformsExceptionSchema,
} from '../components'

export const actionCreatePlatformVersionHandler = new Hono()
  .get(
    '/#Action=CreatePlatformVersion',
    describeRoute({
      operationId: 'GET_CreatePlatformVersion',
      description: 'Create a new version of your custom platform.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreatePlatformVersionResultSchema) } },
        },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '481': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
        '482': {
          description: 'TooManyPlatformsException',
          content: { 'text/xml': { schema: resolver(TooManyPlatformsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        PlatformName: 'string',
        PlatformVersion: 'string',
        PlatformDefinitionBundle: type({
          'S3Bucket?': type(S3BucketSchema).and(
            type('unknown').describe('The Amazon S3 bucket where the data is located.'),
          ),
          'S3Key?': type(S3KeySchema).and(
            type('unknown').describe('The Amazon S3 key where the data is located.'),
          ),
        }).describe('The bucket and key of an item stored in Amazon S3.'),
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'OptionSettings?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ConfigurationOptionSettingSchema).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TagSchema).array(),
        ),
        Action: "'CreatePlatformVersion'",
        Version: "'2010-12-01'",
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
    '/#Action=CreatePlatformVersion',
    describeRoute({
      operationId: 'POST_CreatePlatformVersion',
      description: 'Create a new version of your custom platform.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreatePlatformVersionResultSchema) } },
        },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '481': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
        '482': {
          description: 'TooManyPlatformsException',
          content: { 'text/xml': { schema: resolver(TooManyPlatformsExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreatePlatformVersion'", Version: "'2010-12-01'" })),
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
