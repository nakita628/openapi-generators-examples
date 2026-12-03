import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, InstanceIdSchema, DedicatedHostIdSchema } from '../components'

export const actionDisassociateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=DisassociateInstanceEventWindow',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        InstanceEventWindowId: z.string(),
        AssociationTarget: z
          .object({
            InstanceIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(InstanceIdSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description: 'The IDs of the instances to disassociate from the event window.',
                  }),
              )
              .exactOptional(),
            InstanceTags: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(TagSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event window.',
                  }),
              )
              .exactOptional(),
            DedicatedHostIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(DedicatedHostIdSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The IDs of the Dedicated Hosts to disassociate from the event window.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The targets to disassociate from the specified event window.' }),
        Action: z.literal('DisassociateInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DisassociateInstanceEventWindow',
    sValidator(
      'query',
      z.object({
        Action: z.literal('DisassociateInstanceEventWindow'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
