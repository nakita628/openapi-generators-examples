import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ShieldInformationBarrierBaseSchema } from '../components'

export const shieldInformationBarrierSegmentsHandler = new Hono()
  .get(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    sValidator('param', v.object({ shield_information_barrier_segment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    sValidator('param', v.object({ shield_information_barrier_segment_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.pipe(v.string(), v.regex(/\S+/)),
              v.description('The updated name for the shield information barrier segment.'),
              v.metadata({ examples: ['Investment Banking'] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description('The updated description for\nthe shield information barrier segment.'),
              v.metadata({
                examples: [
                  "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
                ],
              }),
            ),
          }),
        ),
        v.description(
          "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    sValidator('param', v.object({ shield_information_barrier_segment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segments',
    sValidator(
      'query',
      v.object({
        shield_information_barrier_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barrier_segments',
    sValidator(
      'json',
      v.object({
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        name: v.pipe(
          v.string(),
          v.description('Name of the shield information barrier segment.'),
          v.metadata({ examples: ['Investment Banking'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the shield information barrier segment.'),
            v.metadata({
              examples: [
                "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
