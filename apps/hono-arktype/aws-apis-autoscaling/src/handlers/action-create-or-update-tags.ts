import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { XmlStringSchema, TagKeySchema, TagValueSchema } from '../components'

export const actionCreateOrUpdateTagsHandler = new Hono()
  .get(
    '/#Action=CreateOrUpdateTags',
    sValidator(
      'query',
      type({
        Tags: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'ResourceId?': type(XmlStringSchema).and(
                type('unknown').describe('The name of the Auto Scaling group.'),
              ),
              'ResourceType?': type(XmlStringSchema).and(
                type('unknown').describe(
                  'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                ),
              ),
              Key: type(TagKeySchema).and(type('unknown').describe('The tag key.')),
              'Value?': type(TagValueSchema).and(type('unknown').describe('The tag value.')),
              'PropagateAtLaunch?': type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  'Determines whether the tag is added to new instances as they are launched in the group.',
                ),
              ),
            }).describe('Describes a tag for an Auto Scaling group.'),
          ).array(),
        ),
        Action: "'CreateOrUpdateTags'",
        Version: "'2011-01-01'",
      }),
    ),
    sValidator(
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
    '/#Action=CreateOrUpdateTags',
    sValidator('query', type({ Action: "'CreateOrUpdateTags'", Version: "'2011-01-01'" })),
    sValidator(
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
