import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ShieldInformationBarrierBaseSchema } from '../components'

export const shieldInformationBarrierSegmentsHandler = new Hono()
  .get(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    tbValidator('param', Type.Object({ shield_information_barrier_segment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    tbValidator('param', Type.Object({ shield_information_barrier_segment_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              pattern: '\\S+',
              description: 'The updated name for the shield information barrier segment.',
              examples: ['Investment Banking'],
            }),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The updated description for\nthe shield information barrier segment.',
                examples: [
                  "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
                ],
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          description:
            "An object containing update(s) to be made on the Shield\nInformation Barrier Segment. Possible properties include\n'name' and 'description', the value in object is the update.",
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_information_barrier_segments/:shield_information_barrier_segment_id',
    tbValidator('param', Type.Object({ shield_information_barrier_segment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_information_barrier_segments',
    tbValidator(
      'query',
      Type.Object({
        shield_information_barrier_id: Type.String(),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_information_barrier_segments',
    tbValidator(
      'json',
      Type.Object({
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        name: Type.String({
          description: 'Name of the shield information barrier segment.',
          examples: ['Investment Banking'],
        }),
        description: Type.Optional(
          Type.String({
            description: 'Description of the shield information barrier segment.',
            examples: [
              "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
