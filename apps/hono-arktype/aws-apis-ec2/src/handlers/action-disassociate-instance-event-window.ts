import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TagSchema, InstanceIdSchema, DedicatedHostIdSchema } from '../components'

export const actionDisassociateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=DisassociateInstanceEventWindow',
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
              'The IDs of the instances to disassociate from the event window.',
            ),
          ),
          'InstanceTags?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(TagSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              'The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event window.',
            ),
          ),
          'DedicatedHostIds?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(DedicatedHostIdSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              'The IDs of the Dedicated Hosts to disassociate from the event window.',
            ),
          ),
        }).describe('The targets to disassociate from the specified event window.'),
        Action: "'DisassociateInstanceEventWindow'",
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
    '/#Action=DisassociateInstanceEventWindow',
    sValidator(
      'query',
      type({ Action: "'DisassociateInstanceEventWindow'", Version: "'2016-11-15'" }),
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
