import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ShieldInformationBarrierBaseSchema } from '../components'

export const shieldInformationBarrierSegmentsHandler = new Hono()
  .get(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    sValidator('param', z.object({ shield_information_barrier_segment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    sValidator('param', z.object({ shield_information_barrier_segment_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .regex(/\S+/)
            .meta({
              description: 'The updated name for the shield information barrier segment.',
              examples: ['Investment Banking'],
            })
            .exactOptional(),
          description: z
            .string()
            .nullable()
            .meta({
              description: 'The updated description for\nthe shield information barrier segment.',
              examples: [
                "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            })
            .exactOptional(),
        })
        .meta({
          description:
            "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    sValidator('param', z.object({ shield_information_barrier_segment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segments',
    sValidator(
      'query',
      z.object({
        shield_information_barrier_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barrier_segments',
    sValidator(
      'json',
      z.object({
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        name: z
          .string()
          .meta({
            description: 'Name of the shield information barrier segment.',
            examples: ['Investment Banking'],
          }),
        description: z
          .string()
          .meta({
            description: 'Description of the shield information barrier segment.',
            examples: [
              "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
