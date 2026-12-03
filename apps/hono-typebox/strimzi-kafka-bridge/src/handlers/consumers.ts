import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ConsumerSchema,
  OffsetCommitSeekListSchema,
  PartitionsSchema,
  TopicsSchema,
} from '../components'

export const consumersHandler = new Hono()
  .post(
    '/consumers/:groupid',
    tbValidator('param', Type.Object({ groupid: Type.String() })),
    tbValidator('json', ConsumerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/beginning',
    tbValidator('param', Type.Object({ groupid: Type.String(), name: Type.String() })),
    tbValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/end',
    tbValidator('param', Type.Object({ groupid: Type.String(), name: Type.String() })),
    tbValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/subscription',
    tbValidator('param', Type.Object({ groupid: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/subscription',
    tbValidator('param', Type.Object({ groupid: Type.String(), name: Type.String() })),
    tbValidator('json', TopicsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name/subscription',
    tbValidator('param', Type.Object({ groupid: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions',
    tbValidator('param', Type.Object({ groupid: Type.String(), name: Type.String() })),
    tbValidator('json', OffsetCommitSeekListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/assignments',
    tbValidator('param', Type.Object({ groupid: Type.String(), name: Type.String() })),
    tbValidator('json', PartitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/records',
    tbValidator('param', Type.Object({ groupid: Type.String(), name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        timeout: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_bytes: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name',
    tbValidator('param', Type.Object({ groupid: Type.String(), name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/offsets',
    tbValidator('param', Type.Object({ groupid: Type.String(), name: Type.String() })),
    tbValidator('json', OffsetCommitSeekListSchema),
    (c) => { throw new Error('Not implemented') },
  )
