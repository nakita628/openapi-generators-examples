import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagSchema,
  InstanceIdSchema,
  DedicatedHostIdSchema,
  DisassociateInstanceEventWindowResultSchema,
} from '../components'

export const actionDisassociateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=DisassociateInstanceEventWindow',
    describeRoute({
      operationId: 'GET_DisassociateInstanceEventWindow',
      description:
        '<p>Disassociates one or more targets from an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateInstanceEventWindowResultSchema) },
          },
        },
      },
    }),
    validator(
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
    '/#Action=DisassociateInstanceEventWindow',
    describeRoute({
      operationId: 'POST_DisassociateInstanceEventWindow',
      description:
        '<p>Disassociates one or more targets from an event window.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/event-windows.html">Define event windows for scheduled events</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateInstanceEventWindowResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DisassociateInstanceEventWindow'", Version: "'2016-11-15'" }),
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
