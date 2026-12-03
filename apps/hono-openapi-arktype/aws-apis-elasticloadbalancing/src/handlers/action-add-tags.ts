import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AddTagsOutputSchema,
  AccessPointNameSchema,
  TagSchema,
  AccessPointNotFoundExceptionSchema,
  TooManyTagsExceptionSchema,
  DuplicateTagKeysExceptionSchema,
} from '../components'

export const actionAddTagsHandler = new Hono()
  .get(
    '/#Action=AddTags',
    describeRoute({
      operationId: 'GET_AddTags',
      description:
        '<p>Adds the specified tags to the specified load balancer. Each load balancer can have a maximum of 10 tags.</p> <p>Each tag consists of a key and an optional value. If a tag with the same key is already associated with the load balancer, <code>AddTags</code> updates its value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AddTagsOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
        '482': {
          description: 'DuplicateTagKeysException',
          content: { 'text/xml': { schema: resolver(DuplicateTagKeysExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        LoadBalancerNames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AccessPointNameSchema).array(),
        ),
        Tags: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] >= 1')),
        ),
        Action: "'AddTags'",
        Version: "'2012-06-01'",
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
        '<p>Adds the specified tags to the specified load balancer. Each load balancer can have a maximum of 10 tags.</p> <p>Each tag consists of a key and an optional value. If a tag with the same key is already associated with the load balancer, <code>AddTags</code> updates its value.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/add-remove-tags.html">Tag Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AddTagsOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
        '482': {
          description: 'DuplicateTagKeysException',
          content: { 'text/xml': { schema: resolver(DuplicateTagKeysExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'AddTags'", Version: "'2012-06-01'" })),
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
