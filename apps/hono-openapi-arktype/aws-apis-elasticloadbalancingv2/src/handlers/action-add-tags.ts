import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListenerNotFoundExceptionSchema,
  AddTagsOutputSchema,
  ResourceArnSchema,
  TagSchema,
  DuplicateTagKeysExceptionSchema,
  TooManyTagsExceptionSchema,
  LoadBalancerNotFoundExceptionSchema,
  TargetGroupNotFoundExceptionSchema,
  RuleNotFoundExceptionSchema,
} from '../components'

export const actionAddTagsHandler = new Hono()
  .get(
    '/#Action=AddTags',
    describeRoute({
      operationId: 'GET_AddTags',
      description:
        '<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AddTagsOutputSchema) } },
        },
        '480': {
          description: 'DuplicateTagKeysException',
          content: { 'text/xml': { schema: resolver(DuplicateTagKeysExceptionSchema) } },
        },
        '481': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
        '482': {
          description: 'LoadBalancerNotFoundException',
          content: { 'text/xml': { schema: resolver(LoadBalancerNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'RuleNotFoundException',
          content: { 'text/xml': { schema: resolver(RuleNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ResourceArns: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ResourceArnSchema).array(),
        ),
        Tags: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        ),
        Action: "'AddTags'",
        Version: "'2015-12-01'",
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
    '/#Action=AddTags',
    describeRoute({
      operationId: 'POST_AddTags',
      description:
        '<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AddTagsOutputSchema) } },
        },
        '480': {
          description: 'DuplicateTagKeysException',
          content: { 'text/xml': { schema: resolver(DuplicateTagKeysExceptionSchema) } },
        },
        '481': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
        '482': {
          description: 'LoadBalancerNotFoundException',
          content: { 'text/xml': { schema: resolver(LoadBalancerNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'RuleNotFoundException',
          content: { 'text/xml': { schema: resolver(RuleNotFoundExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'AddTags'", Version: "'2015-12-01'" })),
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
