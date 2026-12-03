import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  CreateCacheParameterGroupResultSchema,
  CacheParameterGroupQuotaExceededFaultSchema,
  CacheParameterGroupAlreadyExistsFaultSchema,
  InvalidCacheParameterGroupStateFaultSchema,
} from '../components'

export const actionCreateCacheParameterGroupHandler = new Hono()
  .get(
    '/#Action=CreateCacheParameterGroup',
    describeRoute({
      operationId: 'GET_CreateCacheParameterGroup',
      description:
        '<p>Creates a new Amazon ElastiCache cache parameter group. An ElastiCache cache parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster or replication group using the CacheParameterGroup.</p> <p>A newly created CacheParameterGroup is an exact duplicate of the default parameter group for the CacheParameterGroupFamily. To customize the newly created CacheParameterGroup you can change the values of specific parameters. For more information, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyCacheParameterGroup.html">ModifyCacheParameterGroup</a> in the ElastiCache API Reference.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/ParameterGroups.html">Parameters and Parameter Groups</a> in the ElastiCache User Guide.</p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateCacheParameterGroupResultSchema) } },
        },
        '480': {
          description: 'CacheParameterGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(CacheParameterGroupQuotaExceededFaultSchema) },
          },
        },
        '481': {
          description: 'CacheParameterGroupAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(CacheParameterGroupAlreadyExistsFaultSchema) },
          },
        },
        '482': {
          description: 'InvalidCacheParameterGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheParameterGroupStateFaultSchema) } },
        },
        '483': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        CacheParameterGroupName: 'string',
        CacheParameterGroupFamily: 'string',
        Description: 'string',
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: "'CreateCacheParameterGroup'",
        Version: "'2015-02-02'",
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
    '/#Action=CreateCacheParameterGroup',
    describeRoute({
      operationId: 'POST_CreateCacheParameterGroup',
      description:
        '<p>Creates a new Amazon ElastiCache cache parameter group. An ElastiCache cache parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster or replication group using the CacheParameterGroup.</p> <p>A newly created CacheParameterGroup is an exact duplicate of the default parameter group for the CacheParameterGroupFamily. To customize the newly created CacheParameterGroup you can change the values of specific parameters. For more information, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyCacheParameterGroup.html">ModifyCacheParameterGroup</a> in the ElastiCache API Reference.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/ParameterGroups.html">Parameters and Parameter Groups</a> in the ElastiCache User Guide.</p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateCacheParameterGroupResultSchema) } },
        },
        '480': {
          description: 'CacheParameterGroupQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(CacheParameterGroupQuotaExceededFaultSchema) },
          },
        },
        '481': {
          description: 'CacheParameterGroupAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(CacheParameterGroupAlreadyExistsFaultSchema) },
          },
        },
        '482': {
          description: 'InvalidCacheParameterGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidCacheParameterGroupStateFaultSchema) } },
        },
        '483': {
          description: 'TagQuotaPerResourceExceeded',
          content: { 'text/xml': { schema: resolver(TagQuotaPerResourceExceededSchema) } },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '485': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateCacheParameterGroup'", Version: "'2015-02-02'" })),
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
