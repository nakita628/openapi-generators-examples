import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, ResourceTypeSchema } from '../components'

export const actionCreateCapacityReservationHandler = new Hono()
  .get(
    '/#Action=CreateCapacityReservation',
    sValidator(
      'query',
      z.object({
        ClientToken: z.string().exactOptional(),
        InstanceType: z.string(),
        InstancePlatform: z.enum([
          'Linux/UNIX',
          'Red Hat Enterprise Linux',
          'SUSE Linux',
          'Windows',
          'Windows with SQL Server',
          'Windows with SQL Server Enterprise',
          'Windows with SQL Server Standard',
          'Windows with SQL Server Web',
          'Linux with SQL Server Standard',
          'Linux with SQL Server Web',
          'Linux with SQL Server Enterprise',
          'RHEL with SQL Server Standard',
          'RHEL with SQL Server Enterprise',
          'RHEL with SQL Server Web',
          'RHEL with HA',
          'RHEL with HA and SQL Server Standard',
          'RHEL with HA and SQL Server Enterprise',
        ]),
        AvailabilityZone: z.string().exactOptional(),
        AvailabilityZoneId: z.string().exactOptional(),
        Tenancy: z.enum(['default', 'dedicated']).exactOptional(),
        InstanceCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        EbsOptimized: z.stringbool().exactOptional(),
        EphemeralStorage: z.stringbool().exactOptional(),
        EndDate: z.iso.datetime({ offset: true }).exactOptional(),
        EndDateType: z.enum(['unlimited', 'limited']).exactOptional(),
        InstanceMatchCriteria: z.enum(['open', 'targeted']).exactOptional(),
        TagSpecifications: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        OutpostArn: z
          .string()
          .regex(/^arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/op-[a-f0-9]{17}$/)
          .exactOptional(),
        PlacementGroupArn: z
          .string()
          .regex(/^arn:aws([a-z-]+)?:ec2:[a-z\d-]+:\d{12}:placement-group\/([^\s].+[^\s]){1,255}$/)
          .exactOptional(),
        Action: z.literal('CreateCapacityReservation'),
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
    '/#Action=CreateCapacityReservation',
    sValidator(
      'query',
      z.object({
        Action: z.literal('CreateCapacityReservation'),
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
