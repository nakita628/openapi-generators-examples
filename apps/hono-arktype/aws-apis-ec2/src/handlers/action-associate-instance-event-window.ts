import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagSchema, InstanceIdSchema, DedicatedHostIdSchema } from '../components'

export const actionAssociateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=AssociateInstanceEventWindow',
    sValidator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        InstanceEventWindowId: 'string',
        AssociationTarget: type({
          'InstanceIds?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(InstanceIdSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              "The IDs of the instances to associate with the event window. If the instance is on a Dedicated Host, you can't specify the Instance ID parameter; you must use the Dedicated Host ID parameter.",
            ),
          ),
          'InstanceTags?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(TagSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              'The instance tags to associate with the event window. Any instances associated with the tags will be associated with the event window.',
            ),
          ),
          'DedicatedHostIds?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(DedicatedHostIdSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              'The IDs of the Dedicated Hosts to associate with the event window.',
            ),
          ),
        }).describe(
          'One or more targets associated with the specified event window. Only one <i>type</i> of target (instance ID, instance tag, or Dedicated Host ID) can be associated with an event window.',
        ),
        Action: "'AssociateInstanceEventWindow'",
        Version: "'2016-11-15'",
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
    '/#Action=AssociateInstanceEventWindow',
    sValidator(
      'query',
      type({ Action: "'AssociateInstanceEventWindow'", Version: "'2016-11-15'" }),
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
