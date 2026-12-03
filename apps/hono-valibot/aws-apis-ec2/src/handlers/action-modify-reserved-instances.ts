import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ReservationIdSchema, StringSchema, InstanceTypeSchema, ScopeSchema } from '../components'

export const actionModifyReservedInstancesHandler = new Hono()
  .get(
    '/#Action=ModifyReservedInstances',
    sValidator(
      'query',
      v.object({
        ReservedInstancesId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ReservationIdSchema, v.any()])),
        ),
        ClientToken: v.optional(v.string()),
        ReservedInstancesConfigurationSetItemType: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    AvailabilityZone: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description('The Availability Zone for the modified Reserved Instances.'),
                      ),
                    ]),
                    InstanceCount: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          '<p>The number of modified Reserved Instances.</p> <note> <p>This is a required field for a request.</p> </note>',
                        ),
                      ),
                    ]),
                    InstanceType: v.intersect([
                      InstanceTypeSchema,
                      v.pipe(
                        v.any(),
                        v.description('The instance type for the modified Reserved Instances.'),
                      ),
                    ]),
                    Platform: v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The network platform of the modified Reserved Instances, which is either EC2-Classic or EC2-VPC.',
                        ),
                      ),
                    ]),
                    Scope: v.intersect([
                      ScopeSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'Whether the Reserved Instance is applied to instances in a Region or instances in a specific Availability Zone.',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description(
                  'Describes the configuration settings for the modified Reserved Instances.',
                ),
              ),
              v.any(),
            ]),
          ),
        ),
        Action: v.literal('ModifyReservedInstances'),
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
    '/#Action=ModifyReservedInstances',
    sValidator(
      'query',
      v.object({ Action: v.literal('ModifyReservedInstances'), Version: v.literal('2016-11-15') }),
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
