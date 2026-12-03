import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema, InstanceIdSchema, DedicatedHostIdSchema } from '../components'

export const actionDisassociateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=DisassociateInstanceEventWindow',
    sValidator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        InstanceEventWindowId: v.string(),
        AssociationTarget: v.pipe(
          v.partial(
            v.object({
              InstanceIds: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.intersect([InstanceIdSchema, v.any()])),
                ),
                v.pipe(
                  v.any(),
                  v.description('The IDs of the instances to disassociate from the event window.'),
                ),
              ]),
              InstanceTags: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.intersect([TagSchema, v.any()])),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event window.',
                  ),
                ),
              ]),
              DedicatedHostIds: v.intersect([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.intersect([DedicatedHostIdSchema, v.any()])),
                ),
                v.pipe(
                  v.any(),
                  v.description(
                    'The IDs of the Dedicated Hosts to disassociate from the event window.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The targets to disassociate from the specified event window.'),
        ),
        Action: v.literal('DisassociateInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DisassociateInstanceEventWindow',
    sValidator(
      'query',
      v.object({
        Action: v.literal('DisassociateInstanceEventWindow'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
